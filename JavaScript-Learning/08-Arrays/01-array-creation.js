// Creating arrays
console.log([1, 2, 3]); // => [ 1, 2, 3 ]
console.log(Array.of(5)); // => [ 5 ]
console.log(new Array(3).length); // => 3
console.log(Array.from({ length: 4 }, (_, i) => i * i)); // => [ 0, 1, 4, 9 ]
console.log(Array.from("hi")); // => [ 'h', 'i' ]
console.log(new Array(3).fill(0)); // => [ 0, 0, 0 ]
// fill({}) shares ONE object; use Array.from(..., () => ({}))
