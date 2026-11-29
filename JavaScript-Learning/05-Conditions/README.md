# 05. Conditions
Use `if` for ranges and complex logic, `switch` for matching one value against fixed options,
and object lookups for simple value mapping. Prefer early returns over deep nesting.

**Falsy values:** `false, 0, -0, 0n, "", null, undefined, NaN`. Everything else is truthy.

## Files
- [`01-if.js`](01-if.js): if: run code only when the condition is truthy
- [`02-if-else.js`](02-if-else.js): if-else: exactly one of two branches runs
- [`03-else-if.js`](03-else-if.js): else-if: first matching branch wins, so order matters
- [`04-nested-conditions.js`](04-nested-conditions.js): Nested conditions vs guard clauses
- [`05-switch.js`](05-switch.js): switch: compares with === ; break stops fall-through
- [`06-truthy-falsy.js`](06-truthy-falsy.js): Truthy and Falsy values
- [`practice-questions.js`](practice-questions.js)

## Mini project
[`mini-project-grade-calculator`](mini-project-grade-calculator/): open `index.html`.
