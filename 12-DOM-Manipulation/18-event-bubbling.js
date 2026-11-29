// Bubbling: event travels from the target up to ancestors (default)
sandbox.innerHTML = "<div id='outer'>Outer <button id='inner'>Click inner</button></div>";
for (const id of ["inner", "outer"]) {
  sandbox.querySelector(`#${id}`).addEventListener("click", () => console.log(id));
}
// Click the button: inner, then outer
