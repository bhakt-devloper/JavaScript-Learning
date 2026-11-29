// Turning objects into arrays and back
const marks = { maths: 90, science: 75 };
console.log(Object.keys(marks)); // => [ 'maths', 'science' ]
console.log(Object.values(marks)); // => [ 90, 75 ]
console.log(Object.entries(marks)); // => [ [ 'maths', 90 ], [ 'science', 75 ] ]
const curved = Object.fromEntries(Object.entries(marks).map(([k, v]) => [k, v + 5]));
console.log(curved); // => { maths: 95, science: 80 }
