// Mini Project: Student Information Program (run: node student-info.js)
const SCHOOL = "City College";
const student = { name: "Riya Sharma", roll: 21, course: "BCA" };
let marks = [78, 85, 91];

marks = [...marks, 88]; // new array instead of mutating

const total = marks.reduce((sum, m) => sum + m, 0);
const average = total / marks.length;
let result = "Fail";
if (average >= 40) result = "Pass";

console.log(`--- ${SCHOOL} ---`);
console.log(`Name   : ${student.name}`);
console.log(`Roll   : ${student.roll}`);
console.log(`Course : ${student.course}`);
console.log(`Marks  : ${marks.join(", ")}`);
console.log(`Average: ${average.toFixed(2)}`); // => Average: 85.50
console.log(`Result : ${result}`); // => Result : Pass
// Try: add a second student and print both using one function.
