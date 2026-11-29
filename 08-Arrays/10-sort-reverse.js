// sort and reverse mutate; default sort compares strings
console.log([10, 9, 1].sort()); // => [ 1, 10, 9 ]
console.log([10, 9, 1].sort((a, b) => a - b)); // => [ 1, 9, 10 ]
const names = ["zara", "Amit"];
console.log(names.toSorted((a, b) => a.localeCompare(b))); // => [ 'Amit', 'zara' ]
console.log(names); // => [ 'zara', 'Amit' ]
console.log([1, 2, 3].toReversed()); // => [ 3, 2, 1 ]
