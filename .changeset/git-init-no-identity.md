---
"generator-easy-ui5": patch
---

Do not fail the generator when the git repository cannot be initialized or the initial commit cannot be created (e.g. git not installed or no git user identity configured); log a warning with instructions instead.
