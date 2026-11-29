// Simple Calculator: functions stored in an object
const operations = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  multiply: (a, b) => a * b,
  divide: (a, b) => (b === 0 ? null : a / b),
};
const value = (id) => document.querySelector(id).value;

document.querySelector("#form").addEventListener("submit", (event) => {
  event.preventDefault();
  const answer = operations[value("#op")](Number(value("#a")), Number(value("#b")));
  document.querySelector("#result").textContent =
    answer === null ? "Cannot divide by zero. Change the second number." : `Result: ${Number(answer.toFixed(10))}`;
});
