// clear() wipes EVERY key for this origin, so use sessionStorage for the demo
sessionStorage.setItem("lesson:a", "1");
sessionStorage.setItem("lesson:b", "2");
sessionStorage.clear();
console.log(sessionStorage.length); // 0
