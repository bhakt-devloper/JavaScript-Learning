// Indexing: positions start at 0
const word = "React";
console.log(word[0], word.charAt(1)); // => R e
console.log(word.at(-1)); // => t
console.log(word[word.length - 1]); // => t
console.log(word[10], word.charAt(10) === ""); // => undefined true
console.log(word.charCodeAt(0), String.fromCharCode(82)); // => 82 R
