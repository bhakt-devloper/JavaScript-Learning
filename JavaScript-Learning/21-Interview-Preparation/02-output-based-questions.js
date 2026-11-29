// Predict first, then compare
var x = 10;
function q1() { console.log(x); var x = 20; }
q1(); // => undefined

for (var i = 0; i < 3; i++) setTimeout(() => console.log("q2", i), 0); // q2 3 (three times)

console.log("q3 sync"); // => q3 sync
setTimeout(() => console.log("q4 timeout"), 0);
Promise.resolve().then(() => console.log("q5 promise")); // prints before q2 and q4

const a = { n: 1 };
const b = a;
b.n = 2;
console.log(a.n); // => 2

const obj = { name: "o", regular() { return this.name; }, arrow: () => typeof this?.name };
console.log(obj.regular(), obj.arrow()); // => o undefined
console.log([1, 2, 3].map((n) => { n * 2; })); // => [ undefined, undefined, undefined ]
