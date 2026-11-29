// The event object describes what happened
sandbox.innerHTML = "<div style='padding:20px;border:1px solid'><button>Inspect</button></div>";
sandbox.querySelector("div").addEventListener("click", (e) => {
  console.log("type:", e.type);
  console.log("target:", e.target.tagName);
  console.log("currentTarget:", e.currentTarget.tagName);
  console.log("position:", e.clientX, e.clientY, "shift:", e.shiftKey);
});
