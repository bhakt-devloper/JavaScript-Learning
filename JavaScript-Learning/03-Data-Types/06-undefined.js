// Undefined: "no value has been given"
let pending;
console.log(pending); // => undefined
const obj = {};
console.log(obj.missing); // => undefined
function noReturn() {}
console.log(noReturn()); // => undefined
console.log([1][5]); // => undefined
const greet = (name = "guest") => name;
console.log(greet(undefined), greet(null)); // => guest null
