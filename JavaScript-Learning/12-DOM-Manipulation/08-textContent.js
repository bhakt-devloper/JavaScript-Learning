// textContent: all text, including hidden elements
sandbox.innerHTML = "<p id='t'>Visible <span style='display:none'>hidden</span></p>";
const p = sandbox.querySelector("#t");
console.log(p.textContent); // Visible hidden
p.textContent = "<b>not bold</b>";
console.log(p.children.length); // 0
