// Primitive Types: immutable values, compared by value
const samples = ["text", 42, true, undefined, null, 10n, Symbol("id")];
console.log(samples.length); // => 7

let first = "hello";
let second = first; // a copy of the value
second = "bye";
console.log(first, second); // => hello bye

// Methods work through temporary wrapper objects
console.log("js".toUpperCase()); // => JS
