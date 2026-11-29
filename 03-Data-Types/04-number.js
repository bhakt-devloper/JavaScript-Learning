// Number: one type for integers and decimals (64-bit floating point)
console.log(0.1 + 0.2); // => 0.30000000000000004
console.log(Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON); // => true
console.log(Number.MAX_SAFE_INTEGER); // => 9007199254740991
console.log(1 / 0, -1 / 0); // => Infinity -Infinity
console.log(Number("abc")); // => NaN
console.log(NaN === NaN, Number.isNaN(NaN)); // => false true
console.log(Number.isInteger(5.0)); // => true
console.log((1234.567).toFixed(1)); // => 1234.6
// Money: store whole paise or cents to avoid rounding errors
