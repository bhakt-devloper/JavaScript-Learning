// Hoisting basics: declarations are registered before code runs
console.log(a); // => undefined
var a = 10;

try {
  console.log(b);
} catch (error) {
  console.log(error.name); // => ReferenceError
}
let b = 20;
console.log(a + b); // => 30

// let/const ARE hoisted, but stay uninitialized until their line runs.
// Function hoisting is covered in 11-Important-Concepts.
