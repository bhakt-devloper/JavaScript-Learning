// Ternary: condition ? valueIfTrue : valueIfFalse (an expression)
const marks = 72;
console.log(marks >= 40 ? "Pass" : "Fail"); // => Pass
const items = 1;
console.log(`${items} item${items === 1 ? "" : "s"}`); // => 1 item
// Chain sparingly; keep one condition per line
const grade = marks >= 90 ? "A"
  : marks >= 70 ? "B"
  : "C";
console.log(grade); // => B
