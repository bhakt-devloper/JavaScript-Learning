// Spread (...) expands items
const a = [1, 2], b = [3];
console.log([...a, ...b]); // => [ 1, 2, 3 ]
console.log([0, ...a]); // => [ 0, 1, 2 ]
console.log(Math.max(...a, ...b)); // => 3
console.log([...new Set([1, 1, 2])]); // => [ 1, 2 ]
