// Type Conversion: you convert on purpose
console.log(Number("42") + 1); // => 43
console.log(Number(""), Number(" "), Number(null)); // => 0 0 0
console.log(Number(undefined), Number("12px")); // => NaN NaN
console.log(parseInt("12px", 10), parseFloat("3.5kg")); // => 12 3.5
console.log(String(99) + 1); // => 991
console.log((255).toString(2)); // => 11111111
console.log(Boolean([]), Boolean("")); // => true false
// Form inputs give strings: convert before doing maths
