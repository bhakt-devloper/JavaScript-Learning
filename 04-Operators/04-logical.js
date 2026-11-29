// Logical Operators: && (and), || (or), ! (not)
const age = 25, hasId = true, banned = false;
console.log(age >= 18 && hasId); // => true
console.log(age < 18 || banned); // => false
console.log(!banned); // => true
// Precedence: ! then && then ||
console.log(true || false && false); // => true
console.log((true || false) && false); // => false
