// How JavaScript works: creation phase, then execution phase
// Creation: memory is reserved for declarations (this causes hoisting)
// Execution: code runs line by line on the call stack

console.log(early); // => undefined
var early = "assigned";
console.log(sayHi()); // => hi
function sayHi() { return "hi"; }

// Async work is handed to the runtime and comes back through the event loop
console.log("A"); // => A
setTimeout(() => console.log("C (runs last)"), 0);
console.log("B"); // => B
