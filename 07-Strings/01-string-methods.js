// Common String Methods
const text = "  JavaScript  ";
console.log(text.trim()); // => JavaScript
console.log(text.trim().toUpperCase()); // => JAVASCRIPT
console.log("abc".repeat(2)); // => abcabc
console.log("7".padStart(3, "0")); // => 007
console.log("a,b,c".split(",")); // => [ 'a', 'b', 'c' ]
console.log("ab".concat("cd")); // => abcd
console.log("b".localeCompare("a")); // => 1
