// Delegation: one parent listener handles current and future children
sandbox.innerHTML = "<button id='add'>Add task</button><ul><li><button class='done'>Task 1: done</button></li></ul>";
const ul = sandbox.querySelector("ul");
ul.addEventListener("click", (event) => {
  const button = event.target.closest(".done");
  if (!button) return;
  console.log(`Completed ${button.textContent}`);
  button.parentElement.remove();
});
let n = 1;
sandbox.querySelector("#add").addEventListener("click", () => {
  ul.insertAdjacentHTML("beforeend", `<li><button class="done">Task ${++n}: done</button></li>`);
});
