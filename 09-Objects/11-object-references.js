// References: variables point to objects
const first = { n: 1 };
let second = first;
second.n = 2;
console.log(first.n); // => 2
second = { n: 3 }; // reassigning does not affect first
console.log(first.n, second.n); // => 2 3
// React compares references: mutating state gives no "change"
const state = { count: 0 };
console.log(Object.is(state, state), Object.is(state, { ...state })); // => true false
