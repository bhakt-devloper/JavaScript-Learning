// getElementById: one element by id (no # sign)
sandbox.innerHTML = "<p id='status'>Offline</p>";
const status = document.getElementById("status");
status.textContent = "Online";
console.log(status.textContent);                 // Online
console.log(document.getElementById("missing")); // null: check before using
