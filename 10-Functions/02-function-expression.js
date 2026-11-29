// Expression: a function stored in a variable
const square = function squareFn(n) { return n * n; };
console.log(square(6)); // => 36
console.log(square.name); // => squareFn
try { cube(2); } catch (e) { console.log(e.name); } // => ReferenceError
const cube = function (n) { return n ** 3; };
console.log(cube(2)); // => 8
