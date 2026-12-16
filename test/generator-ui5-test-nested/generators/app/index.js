import Generator from "yeoman-generator";
import path from "path";
import url from "url";

const __dirname = url.fileURLToPath(new URL(".", import.meta.url));

export default class extends Generator {
	static displayName = "Generator with a nested generator";

	// resolved by easy-ui5 against the available generators
	// (explicit "app" subcommand as the fixture has no root generator)
	static nestedGenerators = ["test-v8:app"];

	async writing() {
		this.sourceRoot(path.join(__dirname, "templates"));
		this.fs.copy(this.templatePath("testFileK.md"), this.destinationPath("testFileK.md"));
	}
}
