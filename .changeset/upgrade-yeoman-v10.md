---
"generator-easy-ui5": minor
---

Upgrade to yeoman-generator 10 and yeoman-environment 8, and update all dependencies

The minimum supported Node.js version is now `^22.22.2 || ^24.15.0 || >=26.0.0` (previously `>=22.13`), as required by yeoman-environment 8. Node.js 23 and 25 are no longer supported.

Plugin generators don't need to change: they keep their own yeoman-generator version and still run in the new environment. The test matrix now installs each fixture's own yeoman-generator (majors 4, 5, 6, 7, 8 and the new 10) instead of resolving the one of easy-ui5 itself.
