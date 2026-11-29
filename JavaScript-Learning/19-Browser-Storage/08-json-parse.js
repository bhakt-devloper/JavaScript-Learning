// Parse defensively: stored data may be missing or damaged
function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}
localStorage.setItem("lesson:broken", "{oops");
console.log(load("lesson:broken", []).length);   // 0
console.log(load("lesson:missing", "default"));  // default
