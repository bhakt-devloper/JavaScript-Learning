// click and double click
sandbox.innerHTML = "<button>Click or double-click</button>";
const button = sandbox.querySelector("button");
button.addEventListener("click", (e) => console.log(`click, count in a row: ${e.detail}`));
button.addEventListener("dblclick", () => console.log("double click"));
