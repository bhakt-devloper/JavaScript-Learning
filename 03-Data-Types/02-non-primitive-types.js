// Non-Primitive Types: objects, arrays, functions, dates, maps...
const a = { score: 1 };
const b = a; // same object, two names
b.score = 2;
console.log(a.score); // => 2

console.log({} === {}); // => false
console.log(a === b); // => true
console.log(Array.isArray([1])); // => true
console.log(typeof function () {}); // => function
