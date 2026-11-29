// Moving around the tree
sandbox.innerHTML = "<ul id='menu'><li>A</li><li class='on'>B</li><li>C</li></ul>";
const on = sandbox.querySelector(".on");
console.log(on.parentElement.id);                   // menu
console.log(on.previousElementSibling.textContent); // A
console.log(on.nextElementSibling.textContent);     // C
console.log(on.closest("ul").firstElementChild.textContent); // A
console.log(on.matches("li.on"));                   // true
