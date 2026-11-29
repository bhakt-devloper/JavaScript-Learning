// Ways to create objects
const literal = { type: "literal" };
const viaConstructor = new Object();
viaConstructor.type = "constructor";
const proto = { describe() { return `type: ${this.type}`; } };
const child = Object.create(proto);
child.type = "create";
console.log(literal.type, viaConstructor.type); // => literal constructor
console.log(child.describe()); // => type: create

const makeUser = (name) => ({ name, active: true }); // factory
console.log(makeUser("Ila")); // => { name: 'Ila', active: true }
