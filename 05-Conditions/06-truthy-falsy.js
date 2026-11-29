// Truthy and Falsy values
const falsy = [false, 0, -0, 0n, "", null, undefined, NaN];
console.log(falsy.some(Boolean)); // => false
const truthy = ["0", "false", [], {}, -1, Infinity];
console.log(truthy.every(Boolean)); // => true

// Remove falsy entries
console.log([0, "a", "", "b", null].filter(Boolean)); // => [ 'a', 'b' ]
// Pitfall: 0 may be a valid value
const quantity = 0;
console.log(quantity ? "has value" : "looks missing"); // => looks missing
