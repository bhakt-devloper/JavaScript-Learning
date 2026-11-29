// Recursion: a function calls itself. Needs a base case and progress.
const factorial = (n) => (n <= 1 ? 1 : n * factorial(n - 1));
console.log(factorial(5)); // => 120
const countLeaves = (node) =>
  Array.isArray(node) ? node.reduce((s, child) => s + countLeaves(child), 0) : 1;
console.log(countLeaves([1, [2, [3, 4]], 5])); // => 5
const forever = () => forever();
try { forever(); } catch (e) { console.log(e.name); } // => RangeError
