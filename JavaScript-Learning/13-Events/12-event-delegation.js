// Delegation with data attributes: a toolbar
sandbox.innerHTML = "<nav><button data-color='tomato'>Red</button><button data-color='seagreen'>Green</button></nav><p>Sample text</p>";
sandbox.querySelector("nav").addEventListener("click", (e) => {
  const { color } = e.target.dataset;
  if (color) sandbox.querySelector("p").style.color = color;
});
