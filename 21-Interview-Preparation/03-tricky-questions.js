// Surprising behaviour and the reason
console.log(typeof typeof 1); // => string
console.log([] == false, !![]); // => true true
console.log([1, 2] + [3]); // => 1,23
console.log(3 > 2 > 1); // => false
console.log("b" + "a" + +"a" + "a"); // => baNaNa
console.log(Math.max(), Math.min()); // => -Infinity Infinity
console.log(0.1 * 3 === 0.3); // => false
const arr = [1, 2, 3];
arr[6] = 7;
console.log(arr.length); // => 7
const keys = {};
keys[{ a: 1 }] = "first";
keys[{ b: 2 }] = "second"; // both keys become "[object Object]"
console.log(Object.keys(keys).length); // => 1
