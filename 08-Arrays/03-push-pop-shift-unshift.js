// End: push/pop. Start: unshift/shift (slower, items are re-indexed)
const queue = ["b"];
console.log(queue.push("c")); // => 2
console.log(queue.unshift("a")); // => 3
console.log(queue); // => [ 'a', 'b', 'c' ]
console.log(queue.pop(), queue.shift()); // => c a
console.log(queue); // => [ 'b' ]
