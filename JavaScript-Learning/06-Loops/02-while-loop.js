// while: check first, then run
let number = 9875, digits = 0;
while (number > 0) {
  number = Math.floor(number / 10); // must progress, or the loop never ends
  digits++;
}
console.log(digits); // => 4
