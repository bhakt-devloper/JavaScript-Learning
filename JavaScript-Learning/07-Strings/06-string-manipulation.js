// Manipulation: slicing, replacing, rebuilding
const s = "JavaScript";
console.log(s.slice(0, 4), s.slice(-6)); // => Java Script
console.log(s.substring(4, 0)); // => Java
console.log("a-b-c".replace("-", "+")); // => a+b-c
console.log("a-b-c".replaceAll("-", "+")); // => a+b+c
console.log([..."stressed"].reverse().join("")); // => desserts

const slug = (title) => title.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
console.log(slug("  Hello, React World! ")); // => hello-react-world
