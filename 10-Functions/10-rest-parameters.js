// Rest collects remaining arguments into a real array
const total = (...nums) => nums.reduce((a, b) => a + b, 0);
console.log(total(1, 2, 3, 4)); // => 10
console.log(total()); // => 0
const tag = (label, ...items) => `${label}: ${items.join("/")}`;
console.log(tag("langs", "js", "ts")); // => langs: js/ts
// Rest gathers (in definitions); spread expands (in calls). Rest must be last.
