// includes returns boolean; indexOf returns a position
const list = ["js", "css", NaN];
console.log(list.includes("css")); // => true
console.log(list.indexOf("css"), list.indexOf("go")); // => 1 -1
console.log(list.includes(NaN), list.indexOf(NaN)); // => true -1
console.log([{ a: 1 }].includes({ a: 1 })); // => false
