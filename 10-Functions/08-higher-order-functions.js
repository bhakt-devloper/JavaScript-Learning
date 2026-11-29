// Higher-order function: takes and/or returns a function
const multiplier = (factor) => (n) => n * factor;
console.log(multiplier(3)(5)); // => 15

const pipe = (...fns) => (value) => fns.reduce((acc, fn) => fn(acc), value);
const clean = pipe((s) => s.trim(), (s) => s.toUpperCase());
console.log(clean("  ok ")); // => OK

const once = (fn) => { let done = false, result; return (...args) => {
  if (!done) { done = true; result = fn(...args); } return result; }; };
const init = once((x) => x * 10);
console.log(init(1), init(2)); // => 10 10
