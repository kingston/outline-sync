---
'outline-sync': patch
---

Fix vulnerable dependencies, including a high-severity `zod` advisory (memory exhaustion when validating oversized constrained collections) by upgrading `zod` from v3 to v4.6. Config defaults behave as before: omitted `outline`, `behavior`, `mcp` and collection `mcp` blocks still get their default values. Also updates `cross-spawn`, `ws`, `form-data`, `file-type`, `playwright` and `uuid` to patched versions.
