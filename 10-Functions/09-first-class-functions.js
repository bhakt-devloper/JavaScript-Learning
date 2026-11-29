// First-class: functions behave like any other value
const operations = { add: (a, b) => a + b, mul: (a, b) => a * b };
console.log(operations["mul"](3, 4)); // => 12
const steps = [(n) => n + 1, (n) => n * 2];
console.log(steps.map((step) => step(5))); // => [ 6, 10 ]
function greet() {}
greet.description = "functions are objects";
console.log(greet.description); // => functions are objects
// First-class = the language feature. Higher-order = a function that uses it.
