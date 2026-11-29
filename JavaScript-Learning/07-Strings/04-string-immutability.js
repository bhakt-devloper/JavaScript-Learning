// Immutability: characters cannot be changed in place
let name = "ravi";
name[0] = "R"; // ignored (TypeError in strict mode)
console.log(name); // => ravi

const fixed = name[0].toUpperCase() + name.slice(1);
console.log(fixed, name); // => Ravi ravi
name = "new"; // reassigning the variable is different from mutating the string
console.log(name); // => new
