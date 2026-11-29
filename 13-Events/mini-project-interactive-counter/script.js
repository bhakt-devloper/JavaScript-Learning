// Interactive Counter: delegation + keyboard events
let count = 0;
const output = document.querySelector("#count");
const stepInput = document.querySelector("#step");

function update(action) {
  const step = Math.max(1, Number(stepInput.value) || 1);
  if (action === "increase") count += step;
  if (action === "decrease") count -= step;
  if (action === "reset") count = 0;
  output.textContent = count;
}

document.querySelector("#controls").addEventListener("click", (e) => {
  if (e.target.dataset.action) update(e.target.dataset.action);
});
document.addEventListener("keydown", (e) => {
  if (e.target === stepInput) return; // arrows edit the input there
  if (e.key === "ArrowUp" || e.key === "ArrowDown") {
    e.preventDefault();
    update(e.key === "ArrowUp" ? "increase" : "decrease");
  }
});
