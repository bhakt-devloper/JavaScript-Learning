// stopPropagation keeps ancestors from receiving the event
sandbox.innerHTML = "<div>Card (opens) <button>Delete (does not open)</button></div>";
sandbox.querySelector("div").addEventListener("click", () => console.log("open card"));
sandbox.querySelector("button").addEventListener("click", (e) => {
  e.stopPropagation();
  console.log("delete only");
});
// stopImmediatePropagation also blocks other listeners on the same element
