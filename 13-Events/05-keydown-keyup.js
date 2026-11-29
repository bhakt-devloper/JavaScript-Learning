// keydown repeats while held; keyup fires once on release
sandbox.innerHTML = "<input aria-label='Keys' placeholder='Press keys, try Enter'>";
const input = sandbox.querySelector("input");
input.addEventListener("keydown", (e) => {
  console.log(`down: ${e.key} (${e.code})${e.repeat ? " repeat" : ""}`);
  if (e.key === "Enter") console.log("Entered:", input.value);
});
input.addEventListener("keyup", (e) => console.log(`up: ${e.key}`));
