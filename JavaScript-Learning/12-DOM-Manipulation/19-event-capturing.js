// Capturing: ancestors are notified on the way DOWN
sandbox.innerHTML = "<div id='outer'>Outer <button id='inner'>Click inner</button></div>";
for (const id of ["inner", "outer"]) {
  sandbox.querySelector(`#${id}`).addEventListener("click", () => console.log(id), { capture: true });
}
// Click the button: outer, then inner
