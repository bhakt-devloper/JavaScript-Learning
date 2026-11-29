// Task (callback) queue: timers, I/O, UI events. One task per loop turn.
setTimeout(() => {
  console.log("task A");
  Promise.resolve().then(() => console.log("microtask from A (before task B)"));
}, 0);
setTimeout(() => console.log("task B"), 0);

// Expected output:
//   task A
//   microtask from A (before task B)
//   task B
