// Callback: a function passed to another to be called by it
function process(list, callback) {
  const out = [];
  for (const item of list) out.push(callback(item));
  return out;
}
console.log(process([1, 2], (n) => n + 1)); // => [ 2, 3 ]
// Pass the function, do not call it
console.log(["1", "2", "3"].map(Number)); // => [ 1, 2, 3 ]
console.log(["1", "2", "3"].map(parseInt)); // => [ 1, NaN, NaN ]
// map also passes the index, which parseInt reads as the radix
