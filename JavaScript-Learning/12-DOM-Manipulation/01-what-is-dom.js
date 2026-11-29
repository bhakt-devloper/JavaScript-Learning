// DOM: Document Object Model
sandbox.innerHTML = "<h2 id='title'>Hello DOM</h2>";
const title = document.querySelector("#title");
console.log(title.tagName);       // H2
console.log(title.textContent);   // Hello DOM
title.textContent = "Changed by JavaScript";
