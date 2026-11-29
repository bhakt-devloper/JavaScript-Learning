// Attributes (HTML) vs properties (DOM object)
sandbox.innerHTML = "<input value='start' data-user-id='42'>";
const input = sandbox.querySelector("input");
input.value = "typed";
console.log(input.value, input.getAttribute("value")); // typed start
input.setAttribute("placeholder", "Name");
console.log(input.hasAttribute("placeholder"));        // true
input.removeAttribute("placeholder");
console.log(input.dataset.userId);                     // 42
