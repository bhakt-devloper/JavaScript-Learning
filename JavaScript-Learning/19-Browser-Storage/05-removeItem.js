// removeItem deletes one key
localStorage.setItem("lesson:temp", "x");
localStorage.removeItem("lesson:temp");
console.log(localStorage.getItem("lesson:temp")); // null
