// Arrow functions: short syntax, no own this, cannot be used with new
const add = (a, b) => a + b;        // implicit return
const double = (n) => n * 2;
const makeObj = (id) => ({ id });   // wrap object literals in ()
const block = (n) => { return n; };  // braces need return
console.log(add(2, 3), double(4)); // => 5 8
console.log(makeObj(1), block(9)); // => { id: 1 } 9
const forgot = (n) => { n * 2; };
console.log(forgot(2)); // => undefined
