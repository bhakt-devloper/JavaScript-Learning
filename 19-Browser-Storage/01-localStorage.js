// localStorage persists across reloads; values are always strings
const visits = Number(localStorage.getItem("lesson:visits") ?? 0) + 1;
localStorage.setItem("lesson:visits", visits);
console.log(`You ran this lesson ${visits} time(s). Run it again.`);
