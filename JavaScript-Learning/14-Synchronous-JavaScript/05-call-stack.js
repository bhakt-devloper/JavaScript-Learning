// Reading the stack when something fails
function inner() { throw new Error("broke"); }
function outer() { inner(); }
try {
  outer();
} catch (error) {
  const frames = error.stack.split("\n").slice(1, 3);
  console.log(frames[0].includes("inner"), frames[1].includes("outer")); // => true true
}
// The top frame is where it failed; lower frames show how you got there
