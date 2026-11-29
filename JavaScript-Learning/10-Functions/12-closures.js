// Practical closure patterns
function createCounter() {
  let count = 0; // private state
  return { inc: () => ++count, get: () => count };
}
const a = createCounter(), b = createCounter();
a.inc(); a.inc(); b.inc();
console.log(a.get(), b.get()); // => 2 1

function memoize(fn) {
  const cache = new Map();
  return (n) => {
    if (!cache.has(n)) cache.set(n, fn(n));
    return cache.get(n);
  };
}
let runs = 0;
const slowSquare = memoize((n) => { runs++; return n * n; });
slowSquare(4); slowSquare(4);
console.log(runs); // => 1
