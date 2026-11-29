// innerHTML reads and writes markup
sandbox.innerHTML = "<strong>Bold</strong> text";
console.log(sandbox.innerHTML);
const userInput = "<img src=x onerror=\"console.log('XSS!')\">";
const safe = document.createElement("p");
safe.textContent = userInput; // shown as text, never executed
sandbox.append(safe);
// Never put untrusted input into innerHTML

// Expected output on load:
//   <strong>Bold</strong> text
