// setItem(key, value) converts values to strings and may throw (quota, privacy mode)
localStorage.setItem("lesson:number", 42);
console.log(typeof localStorage.getItem("lesson:number")); // string
localStorage.setItem("lesson:object", { a: 1 });
console.log(localStorage.getItem("lesson:object"));        // [object Object]
try {
  localStorage.setItem("lesson:safe", "saved");
} catch (error) {
  console.log("Could not save:", error.name);
}
