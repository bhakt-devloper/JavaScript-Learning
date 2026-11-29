// IIFE: Immediately Invoked Function Expression
const secret = (function () {
  const hidden = "abc";
  return hidden.length;
})();
console.log(secret); // => 3
((name) => console.log(`Hello ${name}`))("IIFE"); // => Hello IIFE
(async () => { await null; console.log("async IIFE done"); })();
// Modules and block scope have replaced many older uses
