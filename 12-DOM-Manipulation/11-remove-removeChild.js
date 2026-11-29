// remove() is called on the element; removeChild() on its parent
sandbox.innerHTML = "<p id='a'>A</p><p id='b'>B</p><p id='c'>C</p>";
sandbox.querySelector("#a").remove();
const removed = sandbox.removeChild(sandbox.querySelector("#b")); // returns the node
console.log(removed.textContent, sandbox.children.length); // B 1
sandbox.replaceChildren(); // remove all
console.log(sandbox.children.length); // 0
