// Object.assign(target, ...sources) MUTATES the target
const defaults = { size: "M", color: "black" };
const merged = Object.assign({}, defaults, { color: "red" });
console.log(merged); // => { size: 'M', color: 'red' }
console.log(defaults.color); // => black
Object.assign(defaults, { size: "L" });
console.log(defaults.size); // => L
