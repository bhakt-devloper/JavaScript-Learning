// Scope Chain: lookup moves outward until found, decided by where code is WRITTEN
const where = "global";
function report() { return where; }
function caller() {
  const where = "caller";
  return report(); // lexical scope, not the caller's scope
}
console.log(caller()); // => global
