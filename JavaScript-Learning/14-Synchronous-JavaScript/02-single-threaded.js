// Single thread: one call stack, one piece of JavaScript at a time
let total = 0;
setTimeout(() => console.log("timer sees", total), 0);
for (let i = 1; i <= 1000; i++) total += i; // cannot be interrupted
console.log("loop done", total); // => loop done 500500
// Web Workers / worker threads provide extra threads for heavy work
