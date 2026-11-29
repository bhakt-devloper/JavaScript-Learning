// Synchronous: each line finishes before the next starts
const steps = [];
steps.push("boil water");
steps.push("add tea");
steps.push("serve");
console.log(steps.join(" -> ")); // => boil water -> add tea -> serve
