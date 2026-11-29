// getItem returns null for a missing key
console.log(localStorage.getItem("lesson:nothing")); // null
const theme = localStorage.getItem("lesson:theme") ?? "light";
console.log(theme);
