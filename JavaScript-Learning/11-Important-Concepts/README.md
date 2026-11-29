# 11. Important JavaScript Concepts
These explain *why* the language behaves as it does. Earlier folders show usage; this one shows mechanics.

**`this` priority:** `new` > `call/apply/bind` > object method > plain call. Arrows inherit `this`.

## Files
- [`01-execution-context.js`](01-execution-context.js): Execution Context: the environment in which code runs
- [`02-call-stack.js`](02-call-stack.js): Call Stack: last in, first out record of active calls
- [`03-hoisting.js`](03-hoisting.js): Hoisting in depth
- [`04-scope-chain.js`](04-scope-chain.js): Scope Chain: lookup moves outward until found, decided by where code is WRITTEN
- [`05-lexical-environment.js`](05-lexical-environment.js): Lexical Environment = environment record (local names) + link to the outer one
- [`06-closures.js`](06-closures.js): How closures work: functions keep a live link to variables, not a snapshot
- [`07-this-keyword.js`](07-this-keyword.js): this is decided by HOW a normal function is called
- [`08-call-apply-bind.js`](08-call-apply-bind.js): call: invoke with args listed. apply: args in an array. bind: new function.
- [`09-pass-by-value-reference.js`](09-pass-by-value-reference.js): Arguments are always passed by value; for objects the value is a reference
- [`10-shallow-deep-copy.js`](10-shallow-deep-copy.js): How a deep copy works: recurse into every nested value
- [`practice-questions.js`](practice-questions.js)
