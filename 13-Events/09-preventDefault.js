// preventDefault cancels the browser's built-in action
sandbox.innerHTML = "<a href='https://example.com'>Blocked link</a><br><input aria-label='Digits' placeholder='Digits only'>";
sandbox.querySelector("a").addEventListener("click", (e) => {
  e.preventDefault();
  console.log("Navigation prevented:", e.defaultPrevented);
});
sandbox.querySelector("input").addEventListener("beforeinput", (e) => {
  if (e.data && /\D/.test(e.data)) e.preventDefault();
});
