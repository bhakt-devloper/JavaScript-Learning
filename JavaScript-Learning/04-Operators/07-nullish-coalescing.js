// Nullish Coalescing ??: fallback only for null or undefined
const volume = 0;
console.log(volume || 50); // => 50
console.log(volume ?? 50); // => 0
console.log("" ?? "default"); // =>
console.log(null ?? undefined ?? "last"); // => last
// Mixing ?? with || or && needs parentheses, otherwise SyntaxError
console.log((null || 0) ?? 5); // => 0
