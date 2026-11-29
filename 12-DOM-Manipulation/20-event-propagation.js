// Propagation: capture -> target -> bubble
sandbox.innerHTML = "<div><button>Show all phases</button></div>";
const div = sandbox.querySelector("div");
const button = sandbox.querySelector("button");
const names = { 1: "capture", 2: "target", 3: "bubble" };
const log = (e) => console.log(`${e.currentTarget.tagName} ${names[e.eventPhase]}`);
div.addEventListener("click", log, true);
button.addEventListener("click", log);
div.addEventListener("click", log);
// DIV capture, BUTTON target, DIV bubble
