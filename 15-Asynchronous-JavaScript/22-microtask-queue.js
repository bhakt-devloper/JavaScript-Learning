// Microtasks: promise callbacks, await continuations, queueMicrotask
setTimeout(() => console.log("timer (after all microtasks)"), 0);
queueMicrotask(() => {
  console.log("micro 1");
  queueMicrotask(() => console.log("micro 3 (added during draining)"));
});
Promise.resolve().then(() => console.log("micro 2"));
// An endless microtask chain would starve timers and rendering

// Expected output:
//   micro 1
//   micro 2
//   micro 3 (added during draining)
//   timer (after all microtasks)
