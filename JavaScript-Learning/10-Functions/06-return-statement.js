// return ends the function and sends a value back
function firstNegative(list) {
  for (const n of list) if (n < 0) return n;
  return null;
}
console.log(firstNegative([2, -4, -6])); // => -4
const stats = (list) => ({ min: Math.min(...list), max: Math.max(...list) });
console.log(stats([3, 9, 1])); // => { min: 1, max: 9 }
function trap() {
  return // a line break here inserts a semicolon
  "lost";
}
console.log(trap()); // => undefined
