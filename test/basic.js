import path from "path";
import { mkdirSync, cpSync, rmSync, readFileSync } from "fs";
import { execFileSync } from "child_process";
import { createRequire } from "module";
import nodeAssert from "assert/strict";
import assert from "yeoman-assert";
import helpers from "yeoman-test";
import url from "url";

const __dirname = url.fileURLToPath(new URL(".", import.meta.url));
const pluginsHome = path.join(__dirname, "_/plugin-generators");

// One row per yeoman-generator major version we want to verify the easy-ui5
// runtime can host. The fixture sources live under test/generator-ui5-test-v<N>/
// and get copied into the plugin cache before each suite runs. Each fixture
// declares its own `dependencies.yeoman-generator` pin, which gets installed
// into the plugin cache (the tests run in offline mode, so easy-ui5 itself
// doesn't install them). Without that install, every fixture would resolve
// the yeoman-generator of easy-ui5 itself and the matrix would test nothing.
//
// To add another major: drop a fixture directory next to the others, then
// add a row here pointing at it and naming the file it should produce.
const FIXTURES = [
	{ major: 4, subgen: "test-v4", expectedFile: "testFileA.md" },
	{ major: 5, subgen: "test-v5", expectedFile: "testFileC.md" },
	{ major: 6, subgen: "test-v6", expectedFile: "testFileE.md" },
	{ major: 7, subgen: "test-v7", expectedFile: "testFileG.md" },
	{ major: 8, subgen: "test-v8", expectedFile: "testFileI.md" },
	{ major: 10, subgen: "test-v10", expectedFile: "testFileK.md" },
];

// the version of yeoman-generator the fixture resolves (its package.json is not exported, so resolve the main entry)
function resolvedGeneratorMajor(fixtureDir) {
	const require = createRequire(path.join(fixtureDir, "package.json"));
	let dir = path.dirname(require.resolve("yeoman-generator"));
	while (path.basename(dir) !== "yeoman-generator") {
		dir = path.dirname(dir);
	}
	return Number(JSON.parse(readFileSync(path.join(dir, "package.json"), "utf8")).version.split(".")[0]);
}

for (const { major, subgen, expectedFile } of FIXTURES) {
	const fixtureName = `generator-ui5-${subgen}`;
	const fixtureSource = path.join(__dirname, fixtureName);
	const fixtureDest = path.join(pluginsHome, fixtureName);

	describe(`Basic V${major} project capabilities`, function () {
		this.timeout(120000);

		before(function () {
			mkdirSync(fixtureDest, { recursive: true });
			cpSync(fixtureSource, fixtureDest, { recursive: true });
			execFileSync("npm", ["install", "--omit=dev", "--ignore-scripts", "--no-package-lock", "--no-audit", "--no-fund"], {
				cwd: fixtureDest,
				stdio: "ignore",
				shell: process.platform === "win32",
			});
			nodeAssert.equal(resolvedGeneratorMajor(fixtureDest), major, `fixture ${fixtureName} must run with yeoman-generator v${major}`);
		});

		it("should be able to run the test generator", async function () {
			return new Promise((resolve, reject) => {
				helpers
					.run(path.join(__dirname, "../generators/app"))
					.inTmpDir()
					.withArguments([subgen])
					.withOptions({
						pluginsHome,
						offline: true,
						verbose: true,
					})
					.on("end", (ctx) => {
						// ensure the async write took place
						setTimeout(() => {
							resolve(ctx);
						}, 1000);
					})
					.on("error", (err) => {
						reject(err);
					});
			});
		});

		it("should create the test file", function () {
			return assert.file([expectedFile]);
		});

		after(function () {
			rmSync(fixtureDest, { recursive: true });
		});
	});
}
