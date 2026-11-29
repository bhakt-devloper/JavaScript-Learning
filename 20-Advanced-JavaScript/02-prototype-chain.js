// Lookup walks object -> prototype -> ... -> null
const arr = [];
console.log(Object.getPrototypeOf(arr) === Array.prototype); // => true
console.log(Object.getPrototypeOf(Array.prototype) === Object.prototype); // => true
console.log(Object.getPrototypeOf(Object.prototype)); // => null
console.log(typeof arr.hasOwnProperty); // => function
