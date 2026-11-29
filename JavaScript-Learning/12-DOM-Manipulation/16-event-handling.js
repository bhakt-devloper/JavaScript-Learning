// Attach behaviour with addEventListener
sandbox.innerHTML = "<button>Click me</button><p>Clicks: 0</p>";
let clicks = 0;
sandbox.querySelector("button").addEventListener("click", () => {
  clicks += 1;
  sandbox.querySelector("p").textContent = `Clicks: ${clicks}`;
});
// onclick allows only one handler; addEventListener allows many
