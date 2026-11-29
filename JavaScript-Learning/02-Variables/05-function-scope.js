// Function Scope: var, let and const declared in a function stay inside it
function pay() {
  var salary = 5000;
  if (salary > 0) {
    var bonus = 500; // var ignores the block
  }
  return salary + bonus;
}
console.log(pay()); // => 5500
console.log(typeof salary); // => undefined

// Each call gets fresh variables
function counter() {
  let count = 0;
  count++;
  return count;
}
console.log(counter(), counter()); // => 1 1
