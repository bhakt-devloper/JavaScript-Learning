// Removal needs the SAME function reference
sandbox.innerHTML = "<button id='a'>Ping</button> <button id='b'>Stop ping</button>";
const ping = () => console.log("ping");
const a = sandbox.querySelector("#a");
a.addEventListener("click", ping);
sandbox.querySelector("#b").addEventListener("click", () => a.removeEventListener("click", ping));
// AbortController removes many listeners at once
const controller = new AbortController();
a.addEventListener("click", () => console.log("pong"), { signal: controller.signal });
a.addEventListener("dblclick", () => controller.abort());
// Same cleanup idea as the return function of React's useEffect
