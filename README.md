# Easy UI5 Generator

[![NPM version][npm-image]][npm-url]
[![Build Status][test-image]][test-url]
[![Dependency Status][librariesio-image]][repo-url]
[![License Status][license-image]][license-url]
[![REUSE status][reuse-image]][reuse-url]

<!-- prettier-ignore -->
```text

  ███████╗ █████╗ ███████╗██╗   ██╗   ██╗   ██╗██╗███████╗     ▄▄ ▄▄
  ██╔════╝██╔══██╗██╔════╝╚██╗ ██╔╝   ██║   ██║██║██╔════╝     █████
  █████╗  ███████║███████╗ ╚████╔╝    ██║   ██║██║███████╗      ███
  ██╔══╝  ██╔══██║╚════██║  ╚██╔╝     ██║   ██║██║╚════██║       █
  ███████╗██║  ██║███████║   ██║      ╚██████╔╝██║███████║
  ╚══════╝╚═╝  ╚═╝╚══════╝   ╚═╝       ╚═════╝ ╚═╝╚══════╝   v3.10.0

```

## Description

Easy UI5 (`easy-ui5`) 💙 is a [Yeoman](http://yeoman.io/) generator which enables you to create simple [SAPUI5](https://ui5.sap.com)/[OpenUI5](https://sdk.openui5.org)-based web-apps and other UI5-related projects within seconds.

This generator has been created to simplify the creation of your UI5 prototypes. Now you can scaffold simple UI5 projects from the shell/terminal of your choice. The current best practices (such as [async](https://blogs.sap.com/2018/12/18/ui5ers-buzz-41-best-practices-for-async-loading-in-ui5/)) are already baked into our templates so you don't have to worry about the definition of the metadata files.

The purpose of the (preinstalled) `project generator` is to guide you on your first steps with [SAPUI5](https://sapui5.hana.ondemand.com/) and [SAP BTP](https://www.sap.com/products/business-technology-platform.html) deployments. Once you are familiar with those technologies, you might want to tweak the projects to adapt them for productive use-cases (such as continuous deployment pipelines and full i18n).

> Note: This project was formerly located at the [SAP GitHub organization](https://github.com/SAP). Starting with easy-ui5 v3, all templates were outsourced to repositories in the [UI5 Community](https://github.com/ui5-community/). To highlight easy-ui5 is also a fully community driven project, the project was moved to the [UI5 Community](https://github.com/ui5-community/), too. Still SAP employees take care of managing incoming feature requests and bug reports.
>
> By default, it will download the repository [generator-ui5-project](https://github.com/ui5-community/generator-ui5-project/) which contains the templates that were previously integrated in easy-ui5 < 3.

## Requirements

- Get [Node.js](https://nodejs.org/en/download/) (:warning: **version 22.22.2+, 24.15+ or 26+**; Node.js 23 and 25 are not supported).

## Download and Installation

1. Install the generator:

   ```sh
   npm install -g yo generator-easy-ui5
   ```

2. Verify your installation to see if Yeoman has been installed correctly:
   ```sh
   yo
   ```
   Make sure you see the `easy-ui5` generator listed.

## Bootstrapping a new UI5 project

> Create your first UI5 App within a few seconds!

1. Scaffold your UI5 project:

   ```
   yo easy-ui5 project
   ```

2. Answer the prompts to create your new project.

3. Run it locally:
   ```
   cd <your project directory>
   npm start # or "yarn start"
   ```

## Target platforms

During the prompting phase, the project generator will ask on which target platform your app should run. Currently, the following options are available:

- Static webserver
- Application Router
- Application Frontend Service
- SAP HTML5 Application Repository
- SAP Build Work Zone, standard edition
- SAP NetWeaver

> Have a look at the [project generator](https://github.com/ui5-community/generator-ui5-project/) for more usage instruction and information about its available subgenerators.

## More generators

And this is just the start!

We made easy-ui5 extensible, so that the entire [UI5 Community](https://github.com/ui5-community/) can build additional plugins to scaffold any UI5-related development activity.

By default, this generator comes with the [project generator](https://github.com/ui5-community/generator-ui5-project) but there are many others as well:

- [[ui5-community/generator-ui5-ts-app]](https://github.com/ui5-community/generator-ui5-ts-app)
- [[ui5-community/generator-ui5-ts-app-fcl]](https://github.com/ui5-community/generator-ui5-ts-app-fcl)
- [[ui5-community/generator-ui5-app]](https://github.com/ui5-community/generator-ui5-app)
- [[ui5-community/generator-ui5-flp-plugin]](https://github.com/ui5-community/generator-ui5-flp-plugin)
- [[ui5-community/generator-ui5-library]](https://github.com/ui5-community/generator-ui5-library)
- [[ui5-community/generator-ui5-ts-library]](https://github.com/ui5-community/generator-ui5-ts-library)
- [[ui5-community/generator-ui5-wdi5]](https://github.com/ui5-community/generator-ui5-wdi5)
- [[ui5-community/generator-ui5-add-extension]](https://github.com/ui5-community/generator-ui5-add-extension)
- [[ui5-community/generator-ui5-library-webc]](https://github.com/ui5-community/generator-ui5-library-webc)

To download and use any of the plugins above, run the following command:

```sh
yo easy-ui5 [project|ts-app|...] # this is the name of the repository without the "generator-ui5-" prefix
```

## Calling generators

Run the following command to see all subgenerators of a given generator:

```sh
yo easy-ui5 [project|ts-app|...] --list
```

Once you decided on the generator, run:

```sh
yo easy-ui5 [project|ts-app|...]
```

## Configuration

easy-ui5 reads its configuration from `~/.easyui5rc.json` (recommended) or
`~/.easyui5rc` (INI). Both files are optional and use bare option names — no
prefix needed.

`~/.easyui5rc.json`:

```json
{
  "ghAuthToken": "github_pat_...",
  "ghBaseUrl": "https://github.tools.sap/api/v3",
  "pluginsHome": "/Users/me/.npm/_generator-easy-ui5/plugin-generators",
  "addGhBaseUrl": "https://github.tools.sap/api/v3",
  "addGhOrg": "my-org",
  "addSubGeneratorPrefix": "generator-"
}
```

`~/.easyui5rc` (INI alternative):

```text
ghAuthToken=github_pat_...
ghBaseUrl=https://github.tools.sap/api/v3
```

### Cascade & per-project overrides

Resolution walks from the current working directory up to your home directory
(ESLint-style). At each level, `.easyui5rc.json` wins over `.easyui5rc`; closer
files win over farther ones. Add `"root": true` to a file to stop the cascade
at that level.

### Environment variables

Every option also accepts a `EASY_UI5_<SCREAMING_SNAKE>` environment variable
which takes precedence over every config file — ideal for CI:

```sh
EASY_UI5_GH_AUTH_TOKEN=ghp_...
EASY_UI5_GH_BASE_URL=https://github.tools.sap/api/v3
EASY_UI5_PLUGINS_HOME=/var/cache/easy-ui5
```

### Legacy `~/.npmrc` keys (deprecated)

Earlier versions read `easy-ui5_*` keys directly from `~/.npmrc`. These are
still resolved for one release, but npm 11+ warns and npm 12 will reject
unknown user config — please move them to `~/.easyui5rc.json`. The generator
prints a one-time migration notice when it detects legacy keys.

## Proxy settings

If you are running easy-ui5 behind a coporate proxy, just use the default proxy environment variables for Node.js to configure your corporate proxy:

- `HTTP_PROXY`: Specify the value to use as the HTTP proxy for all connections, e.g., `HTTP_PROXY="http://proxy.mycompany.com:8080/"`.
- `HTTPS_PROXY`: Specify the value to use as the HTTPS proxy for all connections, e.g., `HTTPS_PROXY="http://proxy.mycompany.com:8080/"`.
- `NO_PROXY`: Define the hosts that should bypass the proxy, e.g., `NO_PROXY="localhost,.mycompany.com,192.168.6.254:80"`.

In addition, easy-ui5 also supports proxy configuration from the `.npmrc` configuration:

```text
http-proxy=http://proxy.mycompany.com:8080/
https-proxy=http://proxy.mycompany.com:8080/
proxy=http://proxy.mycompany.com:8080/
no-proxy=localhost,.mycompany.com,192.168.6.254:80
```

This configuration is shared with npm itself since this proxy configuration is used to download the packages from npm.

Proxies can be passed as env variables or as npm config options. The highest precedence have the `GLOBAL_AGENT_*` env variables before the regular env variables followed by the npm configuration options, e.g.:

1. env: `GLOBAL_AGENT_HTTP_PROXY`
2. env: `HTTP_PROXY`
3. npm: `http-proxy`
4. npm: `proxy`

## How to obtain support

Please use the GitHub bug tracking system to post questions, bug reports or to create pull requests.

## Releases

Releases are automated via [Changesets](https://github.com/changesets/changesets) and the
[`Release` workflow](.github/workflows/release.yml). Contributors record the intended semver
bump and summary in a `.changeset/*.md` file as part of their PR (`npm run changeset`); when
that PR merges to `main`, a "Version Packages" PR is opened or updated. Merging that PR cuts
the actual release: version bump, `CHANGELOG.md` update, npm publish via OIDC Trusted
Publishing, git tag, GitHub Release.

See [CONTRIBUTING.md](CONTRIBUTING.md#release-life-cycle) for the contributor-facing details.

## Contributing

We welcome any type of contribution (code contributions, pull requests, issues) to this project equally.

Please follow our instructions if you would like to [contribute](https://github.com/ui5-community/generator-easy-ui5/blob/master/CONTRIBUTING.md).

[npm-image]: https://img.shields.io/npm/v/generator-easy-ui5.svg
[npm-url]: https://www.npmjs.com/package/generator-easy-ui5
[test-image]: https://github.com/ui5-community/generator-easy-ui5/actions/workflows/release.yml/badge.svg
[test-url]: https://github.com/ui5-community/generator-easy-ui5/actions/workflows/release.yml
[librariesio-image]: https://img.shields.io/librariesio/github/ui5-community/generator-easy-ui5
[repo-url]: https://github.com/ui5-community/generator-easy-ui5
[license-image]: https://img.shields.io/npm/l/generator-easy-ui5.svg
[license-url]: https://github.com/ui5-community/generator-easy-ui5/blob/master/LICENSE
[reuse-image]: https://api.reuse.software/badge/github.com/ui5-community/generator-easy-ui5/
[reuse-url]: https://api.reuse.software/info/github.com/ui5-community/generator-easy-ui5/
