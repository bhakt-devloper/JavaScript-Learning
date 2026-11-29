// innerText: rendered text only (respects CSS)
sandbox.innerHTML = "<p id='t'>Visible <span style='display:none'>hidden</span></p>";
const p = sandbox.querySelector("#t");
console.log(p.innerText.trim()); // Visible
// innerText triggers layout calculation, so it is slower
