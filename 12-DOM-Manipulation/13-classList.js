// classList: manage classes without overwriting the others
const box = document.createElement("div");
box.textContent = "Styled box";
sandbox.append(box);
box.classList.add("card", "active");
box.classList.remove("active");
box.classList.toggle("highlight");
console.log(box.classList.contains("highlight")); // true
box.classList.replace("card", "panel");
console.log(box.className); // panel highlight
