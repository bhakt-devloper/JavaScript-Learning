// slice copies a range; splice edits the original
const nums = [1, 2, 3, 4, 5];
console.log(nums.slice(1, 3)); // => [ 2, 3 ]
console.log(nums.slice(-2)); // => [ 4, 5 ]
console.log(nums.length); // => 5

const removed = nums.splice(1, 2, "x"); // start, deleteCount, ...insert
console.log(removed); // => [ 2, 3 ]
console.log(nums); // => [ 1, 'x', 4, 5 ]
// Non-mutating version (ES2023)
console.log([1, 2, 3].toSpliced(1, 1)); // => [ 1, 3 ]
