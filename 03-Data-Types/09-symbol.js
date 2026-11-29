// Symbol: a unique value, often used as a collision-free property key
const id1 = Symbol("id");
const id2 = Symbol("id");
console.log(id1 === id2); // => false
console.log(id1.description); // => id

const user = { name: "Om", [id1]: 101 };
console.log(Object.keys(user)); // => [ 'name' ]
console.log(user[id1]); // => 101
console.log(Symbol.for("app") === Symbol.for("app")); // => true
