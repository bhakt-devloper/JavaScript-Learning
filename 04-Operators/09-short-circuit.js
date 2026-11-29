// Short-Circuit Evaluation: the right side runs only if needed
let calls = 0;
const expensive = () => { calls++; return true; };
false && expensive();
true || expensive();
console.log(calls); // => 0

console.log("a" && "b"); // => b
console.log(0 && "b"); // => 0
console.log("" || "guest"); // => guest

const isAdmin = true;
isAdmin && console.log("Show admin menu"); // => Show admin menu
// JSX warning: `count && ...` renders 0. Use `count > 0 && ...`
