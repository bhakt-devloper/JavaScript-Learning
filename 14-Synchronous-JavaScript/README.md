# 14. Synchronous JavaScript
Statements run one at a time on one call stack. A slow task blocks everything after it,
including clicks and rendering in a browser.

## Files
- [`01-what-is-synchronous.js`](01-what-is-synchronous.js): Synchronous: each line finishes before the next starts
- [`02-single-threaded.js`](02-single-threaded.js): Single thread: one call stack, one piece of JavaScript at a time
- [`03-blocking-code.js`](03-blocking-code.js): Blocking code delays everything else
- [`04-execution-order.js`](04-execution-order.js): Order follows calls, not the order of definitions
- [`05-call-stack.js`](05-call-stack.js): Reading the stack when something fails
- [`06-practical-examples.js`](06-practical-examples.js): A synchronous order pipeline
- [`practice-questions.js`](practice-questions.js)

## Mini project
[`mini-project-execution-order`](mini-project-execution-order/): open `index.html`.
