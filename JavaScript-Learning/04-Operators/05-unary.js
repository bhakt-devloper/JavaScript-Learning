// Unary Operators: one operand
let i = 5;
console.log(i++, i); // => 5 6
console.log(++i, i); // => 7 7
console.log(+"42", -"3"); // => 42 -3
console.log(typeof i, !i); // => number false
const obj = { temp: 1 };
delete obj.temp;
console.log(obj); // => {}
console.log(void 0); // => undefined
