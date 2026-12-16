---
"generator-easy-ui5": patch
---

Fix the "Cannot read properties of undefined (reading 'find')" crash when a generator specified via `owner/repo` syntax (e.g. `yo easy-ui5 SAP-samples/ui5-typescript-tutorial`) declares nested generators. The available generators are now looked up lazily to resolve them, missing nested generators are skipped with a warning, and nested generators are no longer downloaded in offline mode.
