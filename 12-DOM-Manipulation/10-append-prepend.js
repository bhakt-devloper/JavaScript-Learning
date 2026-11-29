// append/prepend accept several nodes or strings; appendChild takes one node
sandbox.innerHTML = "<ul><li>Middle</li></ul>";
const ul = sandbox.querySelector("ul");
const make = (text) => Object.assign(document.createElement("li"), { textContent: text });
ul.prepend(make("First"));
ul.append(make("Last"));
ul.children[1].before(make("Before middle"));
ul.children[2].after(make("After middle"));
console.log([...ul.children].map((li) => li.textContent).join(" | "));

// Expected output on load:
//   First | Before middle | Middle | After middle | Last
