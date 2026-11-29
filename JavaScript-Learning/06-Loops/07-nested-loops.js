// Nested loops: inner loop completes for each outer step
for (let row = 1; row <= 4; row++) {
  let line = "";
  for (let col = 1; col <= row; col++) line += "* ";
  console.log(line.trim());
}

// Labelled break leaves both loops
let found;
search: for (let a = 1; a < 10; a++) {
  for (let b = 1; b < 10; b++) {
    if (a * b === 12) { found = [a, b]; break search; }
  }
}
console.log(found); // => [ 2, 6 ]
