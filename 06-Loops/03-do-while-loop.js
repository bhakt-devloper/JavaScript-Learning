// do-while: body runs once before the first check
let attempts = 0;
do {
  attempts++;
} while (attempts < 0);
console.log(attempts); // => 1

const inputs = ["", "", "yes"];
let answer, index = 0;
do {
  answer = inputs[index++];
} while (!answer);
console.log(answer); // => yes
