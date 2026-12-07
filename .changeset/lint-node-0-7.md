---
'outline-sync': patch
---

Rethrown errors (image uploads, search index creation, document parsing) now keep the original error as their `cause`, and search vector stores are built from proper LangChain `Document` instances. Also upgrades `@ktam/lint-node` to 0.7.1, which clears the remaining `minimatch` advisories.
