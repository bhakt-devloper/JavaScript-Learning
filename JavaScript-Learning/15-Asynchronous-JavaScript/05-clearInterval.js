// Stop an interval from outside, e.g. a time limit
let count = 0;
const interval = setInterval(() => count++, 10);
setTimeout(() => {
  clearInterval(interval);
  console.log("stopped, counted at least once:", count > 0);
}, 100);
// Always clean up intervals when a screen or component goes away

// Expected output:
//   stopped, counted at least once: true
