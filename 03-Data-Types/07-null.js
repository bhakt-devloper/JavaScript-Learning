// Null: "intentionally empty", set by the programmer
let selectedUser = null;
console.log(selectedUser); // => null
console.log(typeof null); // => object
console.log(selectedUser === null); // => true
console.log(null == undefined, null === undefined); // => true false
console.log(null + 1, undefined + 1); // => 1 NaN
// typeof null is a historical bug. Check with === null.
