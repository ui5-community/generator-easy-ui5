import path from "path";
import { mkdirSync, cpSync, rmSync } from "fs";
import assert from "yeoman-assert";
import helpers from "yeoman-test";
import url from "url";

const __dirname = url.fileURLToPath(new URL(".", import.meta.url));
const pluginsHome = path.join(__dirname, "_/plugin-generators");

// A generator referenced directly via ${owner}/${repo} syntax which declares
// nested generators: the available generators are not listed upfront in this
// case and must be looked up lazily to resolve the nested generators.
describe("Nested generators for a generator specified via owner/repo", function () {
	this.timeout(120000);

	const fixtures = [
		// the directly specified generator (default dir "/generator", no branch)
		{ source: "generator-ui5-test-nested", dest: "_/test-org/test-nested_generator" },
		// the nested generator (found as local plugin in offline mode)
		{ source: "generator-ui5-test-v8", dest: "generator-ui5-test-v8" },
	];

	before(function () {
		for (const { source, dest } of fixtures) {
			mkdirSync(path.join(pluginsHome, dest), { recursive: true });
			cpSync(path.join(__dirname, source), path.join(pluginsHome, dest), { recursive: true });
		}
	});

	// Note: the execution of the nested generator itself is not asserted, as easy-ui5
	// does not await the chained generator runs and yeoman-test aborts them once the
	// easy-ui5 generator completed. Before the fix, resolving the nested generator
	// failed with "Cannot read properties of undefined (reading 'find')".
	it("should resolve the nested generator and run the generator", async function () {
		await helpers.run(path.join(__dirname, "../generators/app")).withArguments(["test-org/test-nested"]).withOptions({
			pluginsHome,
			offline: true,
			verbose: true,
		});
		// ensure the async write took place
		await new Promise((resolve) => setTimeout(resolve, 1000));
		assert.file(["testFileK.md"]);
	});

	after(function () {
		for (const { dest } of fixtures) {
			rmSync(path.join(pluginsHome, dest), { recursive: true, force: true });
		}
	});
});
