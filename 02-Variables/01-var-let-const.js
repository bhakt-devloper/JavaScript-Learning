// var, let and const compared
var a = 1;
var a = 2; // redeclaring is allowed (a common source of bugs)
console.log(a); // => 2

let b = 1;
b = 2; // reassign: fine. `let b` again: SyntaxError
console.log(b); // => 2

const c = 1;
try { c = 2; } catch (error) { console.log(error.name); } // => TypeError

// const locks the binding, NOT the value
const list = [1];
list.push(2);
console.log(list); // => [ 1, 2 ]
const frozen = Object.freeze({ id: 1 }); // freeze prevents (shallow) changes
frozen.id = 99; // silently ignored outside strict mode
console.log(frozen.id); // => 1
