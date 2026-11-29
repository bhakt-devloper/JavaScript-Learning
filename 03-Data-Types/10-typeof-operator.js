// typeof returns a string describing the type
console.log(typeof "a", typeof 1, typeof true); // => string number boolean
console.log(typeof undefined, typeof 1n, typeof Symbol()); // => undefined bigint symbol
console.log(typeof null, typeof [], typeof {}); // => object object object
console.log(typeof NaN); // => number

// A more precise helper
const typeOf = (v) => Object.prototype.toString.call(v).slice(8, -1);
console.log(typeOf(null), typeOf([]), typeOf(new Date())); // => Null Array Date
