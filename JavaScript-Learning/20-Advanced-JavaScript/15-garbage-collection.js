// Values are collected when unreachable from roots (globals, stack, closures)
let user = { name: "Temp" };
let backup = user;
user = null;
console.log(backup.name); // => Temp
backup = null; // now unreachable: eligible for collection (timing is not controllable)
// Mark-and-sweep also frees objects that only reference each other
