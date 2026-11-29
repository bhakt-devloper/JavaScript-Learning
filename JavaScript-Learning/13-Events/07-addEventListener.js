// Several listeners, plus options
sandbox.innerHTML = "<button>Try me twice</button>";
const button = sandbox.querySelector("button");
button.addEventListener("click", () => console.log("every time"));
button.addEventListener("click", () => console.log("only once"), { once: true });
// { passive: true } promises not to call preventDefault (smoother scrolling)
