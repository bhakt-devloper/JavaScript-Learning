// Global Scope: visible everywhere
const appName = "Tracker";
function show() { return appName; }
console.log(show()); // => Tracker

// globalThis is the global object in every environment
globalThis.shared = "available everywhere";
console.log(shared); // => available everywhere
delete globalThis.shared;

// In a browser script, top-level `var` becomes window.name; let/const do not.
// Node files are wrapped in a module, so top-level var is not global there.

// Accidental global: assigning without a declaration
function leak() { oops = 5; }
leak();
console.log(globalThis.oops); // => 5
delete globalThis.oops; // "use strict" would have thrown a ReferenceError
