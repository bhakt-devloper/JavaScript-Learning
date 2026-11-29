# 18. Error Handling
Catch errors where you can do something useful about them. Never leave an empty `catch`.

| Error | Meaning |
|---|---|
| SyntaxError | code or JSON cannot be parsed |
| ReferenceError | name does not exist (or is in the TDZ) |
| TypeError | value used in an unsupported way |

## Files
- [`01-syntax-errors.js`](01-syntax-errors.js): Syntax errors stop a whole file from running, so we parse strings to demonstrate
- [`02-reference-errors.js`](02-reference-errors.js): Using a name that does not exist
- [`03-type-errors.js`](03-type-errors.js): Operation not allowed for this value
- [`04-try-catch-finally.js`](04-try-catch-finally.js): finally always runs, even after return
- [`05-throw.js`](05-throw.js): throw your own errors; always throw Error objects (they carry a stack)
- [`06-custom-errors.js`](06-custom-errors.js): Custom error classes carry extra information
- [`07-debugging.js`](07-debugging.js): Debugging tools
- [`practice-questions.js`](practice-questions.js)
