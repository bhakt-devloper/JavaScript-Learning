// for (start; condition; step)
let sum = 0;
for (let i = 1; i <= 5; i++) sum += i;
console.log(sum); // => 15

const letters = ["a", "b", "c"];
const reversed = [];
for (let i = letters.length - 1; i >= 0; i--) reversed.push(letters[i]);
console.log(reversed); // => [ 'c', 'b', 'a' ]
