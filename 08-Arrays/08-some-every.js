// some: at least one passes. every: all pass.
const ages = [15, 22, 30];
console.log(ages.some((a) => a < 18)); // => true
console.log(ages.every((a) => a >= 18)); // => false
console.log([].some(Boolean), [].every(Boolean)); // => false true
