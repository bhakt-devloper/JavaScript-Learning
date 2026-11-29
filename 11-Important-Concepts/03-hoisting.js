// Hoisting in depth
console.log(typeof declared); // => function
console.log(typeof expressed); // => undefined
function declared() {}
var expressed = function () {};

// A function declaration is set up first; a later var assignment replaces it
console.log(typeof item); // => function
var item = "text";
function item() {}
console.log(typeof item); // => string

try { new Early(); } catch (e) { console.log(e.name); } // => ReferenceError
class Early {}
