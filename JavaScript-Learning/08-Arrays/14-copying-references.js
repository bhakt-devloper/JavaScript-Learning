// Copies and references
const original = [1, [2, 3]];
const alias = original;           // same array
const shallow = [...original];    // new outer array, shared inner array
const deep = structuredClone(original);
original[0] = 100;
original[1].push(4);
console.log(alias[0]); // => 100
console.log(shallow); // => [ 1, [ 2, 3, 4 ] ]
console.log(deep); // => [ 1, [ 2, 3 ] ]
