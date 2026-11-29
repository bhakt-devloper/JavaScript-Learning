// Dynamic To-Do List: create, toggle, delete with event delegation
const form = document.querySelector("#form");
const list = document.querySelector("#list");
const input = document.querySelector("#task");

function updateCount() {
  const total = list.children.length;
  const done = list.querySelectorAll(".done").length;
  document.querySelector("#count").textContent =
    total ? `${done} of ${total} done` : "No tasks yet. Add your first one.";
}

function createTask(text) {
  const li = document.createElement("li");
  const label = document.createElement("span");
  label.textContent = text;
  li.append(label);
  for (const action of ["Toggle", "Delete"]) {
    const button = document.createElement("button");
    button.textContent = action;
    button.dataset.action = action;
    li.append(" ", button);
  }
  return li;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  list.append(createTask(text));
  form.reset();
  updateCount();
});

list.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const item = button.closest("li");
  if (button.dataset.action === "Delete") item.remove();
  else item.classList.toggle("done");
  updateCount();
});
