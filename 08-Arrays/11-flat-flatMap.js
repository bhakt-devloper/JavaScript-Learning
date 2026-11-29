// flat removes nesting; flatMap = map then flat(1)
const nested = [1, [2, [3, [4]]]];
console.log(nested.flat()); // => [ 1, 2, [ 3, [ 4 ] ] ]
console.log(nested.flat(Infinity)); // => [ 1, 2, 3, 4 ]
console.log(["hi there", "bye"].flatMap((s) => s.split(" "))); // => [ 'hi', 'there', 'bye' ]
console.log([1, 2, 3].flatMap((n) => (n % 2 ? [n, n] : []))); // => [ 1, 1, 3, 3 ]
