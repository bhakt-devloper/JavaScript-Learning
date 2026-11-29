# 10. Functions
Functions are values: store them, pass them and return them.

| | Declaration | Expression | Arrow |
|---|---|---|---|
| Hoisted and callable early | yes | no | no |
| Own `this` / `arguments` | yes | yes | no |

**React link:** components are functions; hooks rely on closures.

## Files
- [`01-function-declaration.js`](01-function-declaration.js): Declaration: callable before it appears
- [`02-function-expression.js`](02-function-expression.js): Expression: a function stored in a variable
- [`03-arrow-functions.js`](03-arrow-functions.js): Arrow functions: short syntax, no own this, cannot be used with new
- [`04-parameters-arguments.js`](04-parameters-arguments.js): Parameters are names in the definition; arguments are values in the call
- [`05-default-parameters.js`](05-default-parameters.js): Defaults apply when the argument is undefined
- [`06-return-statement.js`](06-return-statement.js): return ends the function and sends a value back
- [`07-callback-functions.js`](07-callback-functions.js): Callback: a function passed to another to be called by it
- [`08-higher-order-functions.js`](08-higher-order-functions.js): Higher-order function: takes and/or returns a function
- [`09-first-class-functions.js`](09-first-class-functions.js): First-class: functions behave like any other value
- [`10-rest-parameters.js`](10-rest-parameters.js): Rest collects remaining arguments into a real array
- [`11-function-scope.js`](11-function-scope.js): Functions as private workspaces
- [`12-closures.js`](12-closures.js): Practical closure patterns
- [`13-iife.js`](13-iife.js): IIFE: Immediately Invoked Function Expression
- [`14-recursion.js`](14-recursion.js): Recursion: a function calls itself. Needs a base case and progress.
- [`practice-questions.js`](practice-questions.js)

## Mini project
[`mini-project-calculator`](mini-project-calculator/): open `index.html`.
