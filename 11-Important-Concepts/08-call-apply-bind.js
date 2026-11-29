// call: invoke with args listed. apply: args in an array. bind: new function.
function intro(greeting, mark) { return `${greeting}, ${this.name}${mark}`; }
const person = { name: "Sia" };
console.log(intro.call(person, "Hi", "!")); // => Hi, Sia!
console.log(intro.apply(person, ["Hey", "."])); // => Hey, Sia.
const bound = intro.bind(person, "Yo"); // partial application
console.log(bound("?")); // => Yo, Sia?
console.log(bound.call({ name: "X" }, "?")); // => Yo, Sia?
