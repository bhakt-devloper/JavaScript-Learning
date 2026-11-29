// Execution Order Demo: record every push and pop of three functions
const stack = [];
const history = [];

function track(name, body) {
  stack.push(name);
  history.push(`Enter ${name}. Stack: ${stack.join(" > ")}`);
  body();
  stack.pop();
  history.push(`Leave ${name}. Stack: ${stack.join(" > ") || "empty"}`);
}
const bake = () => track("bake", () => {});
const mix = () => track("mix", () => {});
const makeCake = () => track("makeCake", () => { mix(); bake(); });

document.querySelector("#run").addEventListener("click", () => {
  history.length = 0;
  makeCake();
  document.querySelector("#log").replaceChildren(...history.map((line) => {
    const li = document.createElement("li");
    li.textContent = line;
    return li;
  }));
});
