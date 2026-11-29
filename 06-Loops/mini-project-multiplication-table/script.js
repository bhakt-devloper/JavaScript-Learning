// Multiplication Table Generator
const form = document.querySelector("#form");
const table = document.querySelector("#table");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const number = Number(document.querySelector("#number").value);
  const limit = Number(document.querySelector("#limit").value);
  table.replaceChildren(); // clear old rows
  for (let i = 1; i <= limit; i++) {
    const row = document.createElement("li");
    row.textContent = `${number} × ${i} = ${number * i}`;
    table.append(row);
  }
});
