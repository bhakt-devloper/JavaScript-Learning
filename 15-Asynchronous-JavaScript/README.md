# 15. Asynchronous JavaScript
The runtime handles slow work and the event loop runs your callback later.

**Order:** current synchronous code, then all microtasks (promises), then one task (timers, events), repeat.
"Callback queue" and "task queue" are two names for the same queue.

| Method | Resolves when | Rejects when |
|---|---|---|
| `all` | all fulfil | any rejects |
| `allSettled` | all settle | never |
| `race` | first settles (fulfilled) | first settles (rejected) |
| `any` | first fulfils | all reject |

Network examples need internet and print a friendly error without it.

## Files
- [`01-what-is-asynchronous.js`](01-what-is-asynchronous.js): Asynchronous: start work now, handle the result later
- [`02-setTimeout.js`](02-setTimeout.js): setTimeout(callback, delay, ...args): runs once, after at least `delay` ms
- [`03-setInterval.js`](03-setInterval.js): setInterval repeats until cleared
- [`04-clearTimeout.js`](04-clearTimeout.js): clearTimeout cancels a pending timer: the core of debouncing
- [`05-clearInterval.js`](05-clearInterval.js): Stop an interval from outside, e.g. a time limit
- [`06-callback-functions.js`](06-callback-functions.js): Async callbacks, using the error-first style common in Node
- [`07-callback-hell.js`](07-callback-hell.js): Callback hell: nested, repetitive and hard to handle errors
- [`08-promises.js`](08-promises.js): A Promise represents a future result
- [`09-promise-states.js`](09-promise-states.js): States: pending -> fulfilled OR rejected. A settled promise never changes.
- [`10-then-catch-finally.js`](10-then-catch-finally.js): then: success. catch: failure. finally: always (cleanup)
- [`11-promise-chaining.js`](11-promise-chaining.js): Each then returns a new promise; return values pass along
- [`12-async-await.js`](12-async-await.js): async functions return promises; await pauses only that function
- [`13-try-catch.js`](13-try-catch.js): try/catch handles rejected awaits
- [`14-promise-all.js`](14-promise-all.js): all: results in input order, fails fast
- [`15-promise-allSettled.js`](15-promise-allSettled.js): allSettled: a report for every promise
- [`16-promise-race.js`](16-promise-race.js): race: first to settle wins, useful for timeouts
- [`17-promise-any.js`](17-promise-any.js): any: first SUCCESS wins, e.g. mirror servers
- [`18-fetch-api.js`](18-fetch-api.js): fetch resolves for ANY HTTP response, so check response.ok
- [`19-json.js`](19-json.js): JSON: a text format for data exchange
- [`20-http-requests.js`](20-http-requests.js): Methods: GET read, POST create, PUT replace, PATCH update, DELETE remove
- [`21-event-loop.js`](21-event-loop.js): Event loop: when the stack is empty, drain microtasks, then take one task
- [`22-microtask-queue.js`](22-microtask-queue.js): Microtasks: promise callbacks, await continuations, queueMicrotask
- [`23-task-queue.js`](23-task-queue.js): Task (callback) queue: timers, I/O, UI events. One task per loop turn.
- [`practice-questions.js`](practice-questions.js)

## Mini project
[`mini-project-api-data-app`](mini-project-api-data-app/): open `index.html`.
