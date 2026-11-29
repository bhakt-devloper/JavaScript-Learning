// querySelectorAll: static NodeList of all matches
sandbox.innerHTML = "<p class='x'>A</p><p class='x'>B</p>";
const staticList = sandbox.querySelectorAll(".x");
const liveList = sandbox.getElementsByClassName("x");
sandbox.insertAdjacentHTML("beforeend", "<p class='x'>C</p>");
console.log(staticList.length, liveList.length); // 2 3
console.log([...staticList].map((p) => p.textContent)); // A, B
