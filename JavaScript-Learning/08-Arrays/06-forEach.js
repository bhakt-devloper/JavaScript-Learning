// forEach runs a side effect per item and returns undefined
const out = [];
const returned = [1, 2].forEach((n, index) => out.push(`${index}:${n}`));
console.log(out); // => [ '0:1', '1:2' ]
console.log(returned); // => undefined
// forEach does not wait for async callbacks. Use for-of with await.
