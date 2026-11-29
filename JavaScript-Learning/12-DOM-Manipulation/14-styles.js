// Inline styles, computed styles and CSS variables
const box = document.createElement("div");
box.textContent = "Style me";
sandbox.append(box);
box.style.backgroundColor = "gold"; // camelCase
box.style.padding = "12px";
box.style.setProperty("--gap", "8px");
console.log(getComputedStyle(box).paddingTop); // 12px
// Prefer toggling classes; keep styling in CSS
