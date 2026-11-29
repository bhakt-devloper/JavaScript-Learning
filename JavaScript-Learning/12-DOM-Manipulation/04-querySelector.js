// querySelector: first match of any CSS selector
sandbox.innerHTML = "<div class='card'><span data-role='price'>99</span></div>";
console.log(sandbox.querySelector(".card span").textContent);       // 99
console.log(sandbox.querySelector("[data-role='price']").tagName);  // SPAN
console.log(sandbox.querySelector(".none")?.textContent);           // undefined
