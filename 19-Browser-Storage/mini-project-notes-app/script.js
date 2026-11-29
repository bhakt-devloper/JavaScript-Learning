// Notes app: load, save, delete with localStorage
const KEY = "js-learning:notes";
const list = document.querySelector("#notes");
const status = document.querySelector("#status");

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}
let notes = load();

function render(message) {
  list.replaceChildren(...notes.map((note) => {
    const li = document.createElement("li");
    const text = document.createElement("span");
    const remove = document.createElement("button");
    text.textContent = note.text;
    remove.textContent = "Delete";
    remove.addEventListener("click", () => update(notes.filter((n) => n.id !== note.id), "Note deleted."));
    li.append(text, " ", remove);
    return li;
  }));
  status.textContent = message ?? (notes.length ? `${notes.length} saved` : "No notes yet. Write your first one.");
}

function update(next, message) {
  notes = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(notes));
  } catch {
    message = "Could not save. Browser storage is full or blocked.";
  }
  render(message);
}

document.querySelector("#form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.querySelector("#note");
  const text = input.value.trim();
  if (!text) return;
  update([{ id: Date.now(), text }, ...notes], "Note saved.");
  event.target.reset();
});
render();
