// Before: ||  (breaks for 0). After: real defaults.
function oldStyle(n) { n = n || 10; return n; }
const newStyle = (n = 10) => n;
console.log(oldStyle(0), newStyle(0)); // => 10 0
