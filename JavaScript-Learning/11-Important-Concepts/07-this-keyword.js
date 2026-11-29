// this is decided by HOW a normal function is called
"use strict";
function who() { return this?.name; }
const obj = { name: "obj", who };
console.log(obj.who()); // => obj
console.log(who()); // => undefined
const detached = obj.who;
console.log(detached()); // => undefined
function Person(name) { this.name = name; }
console.log(new Person("new").name); // => new

const timer = {
  name: "timer",
  arrow() { return (() => this.name)(); },
};
console.log(timer.arrow()); // => timer
