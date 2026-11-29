// Execution Context: the environment in which code runs
// Types: global, function (one per call), eval
// Each has: variable environment, lexical environment, this binding
// Phase 1 (creation): declarations set up. Phase 2 (execution): code runs.
function multiply(n) {
  // creation for this call: n = 4, result = undefined
  console.log(result); // => undefined
  var result = n * 2;
  return result;
}
console.log(multiply(4)); // => 8
