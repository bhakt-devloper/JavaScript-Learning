// What is JavaScript: a high-level, dynamic, multi-paradigm language
// - Dynamic typing: a variable can hold any type
// - Single-threaded, with asynchronous features provided by the runtime

let value = 42;
console.log(typeof value); // => number
value = "now a string";
console.log(typeof value); // => string

// Procedural, object-oriented and functional styles all work
const user = { name: "Asha", greet() { return `Hi, ${this.name}`; } };
console.log(user.greet()); // => Hi, Asha
console.log([1, 2, 3].map((n) => n * 10)); // => [ 10, 20, 30 ]

// Java vs JavaScript: different languages. The similar name was marketing.
// ECMAScript = the language specification. JavaScript = an implementation of it.
