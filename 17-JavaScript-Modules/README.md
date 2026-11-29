# 17. JavaScript Modules
A module is a file with its own scope that shares values with `export` and `import`.

**Run:** inside this folder, `node 04-named-import.js`. In browsers use `<script type="module">`
and a local server (for example the Live Server extension), because `file://` blocks module imports.

- Named exports: many per file, imported by exact name in `{ }`.
- Default export: one per file, imported with any name.

## Files
- [`01-what-are-modules.js`](01-what-are-modules.js): Modules keep code organised, reusable and private by default
- [`02-named-export.js`](02-named-export.js): Named exports: inline or in a list
- [`03-default-export.js`](03-default-export.js): Default export: the module's main value
- [`04-named-import.js`](04-named-import.js): Named import, with alias
- [`05-default-import.js`](05-default-import.js): Default import: choose any name
- [`06-module-scope.js`](06-module-scope.js): Module scope: top-level names stay in the file; imports are read-only live bindings
- [`07-dynamic-import.js`](07-dynamic-import.js): import() loads on demand and returns a promise
- [`practice-questions.js`](practice-questions.js)
