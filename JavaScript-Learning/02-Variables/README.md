# 02. Variables
Use `const` by default, `let` when you reassign, and avoid `var`.

| | var | let | const |
|---|---|---|---|
| Scope | function | block | block |
| Redeclare | yes | no | no |
| Reassign | yes | yes | no |
| Before declaration | undefined | TDZ error | TDZ error |

**React link:** state is treated as immutable, so `const` and new copies are the norm.

## Files
- [`01-var-let-const.js`](01-var-let-const.js): var, let and const compared
- [`02-declaration-initialization.js`](02-declaration-initialization.js): Declaration, Initialization and Assignment
- [`03-scope.js`](03-scope.js): Scope: where a name is visible. Inner scopes see outer ones, not the reverse.
- [`04-global-scope.js`](04-global-scope.js): Global Scope: visible everywhere
- [`05-function-scope.js`](05-function-scope.js): Function Scope: var, let and const declared in a function stay inside it
- [`06-block-scope.js`](06-block-scope.js): Block Scope: let and const stay inside { }
- [`07-hoisting.js`](07-hoisting.js): Hoisting basics: declarations are registered before code runs
- [`08-temporal-dead-zone.js`](08-temporal-dead-zone.js): Temporal Dead Zone: from entering a scope until the let/const line runs
- [`practice-questions.js`](practice-questions.js)

## Mini project
[`mini-project-student-info`](mini-project-student-info/): run with Node.
