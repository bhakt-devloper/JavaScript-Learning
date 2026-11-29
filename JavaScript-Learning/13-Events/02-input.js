// input: fires on every change while typing
sandbox.innerHTML = "<input aria-label='Name' placeholder='Type your name'><p></p>";
sandbox.querySelector("input").addEventListener("input", (e) => {
  sandbox.querySelector("p").textContent = `Hello, ${e.target.value || "stranger"}`;
});
