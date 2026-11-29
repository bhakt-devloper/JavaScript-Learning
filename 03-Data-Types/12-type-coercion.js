// Type Coercion: JavaScript converts automatically
console.log("5" + 1); // => 51
console.log("5" - 1); // => 4
console.log("5" * "2"); // => 10
console.log(true + 1); // => 2
console.log(1 + 2 + "3"); // => 33
console.log("1" + 2 + 3); // => 123
console.log(0 == "", "0" == false, 0 === ""); // => true true false
console.log([] + {}); // => [object Object]
// Rule: + with a string concatenates; - * / convert to numbers. Prefer ===.
