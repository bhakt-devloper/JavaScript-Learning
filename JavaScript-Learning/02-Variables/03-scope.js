// Scope: where a name is visible. Inner scopes see outer ones, not the reverse.
const level1 = "outer";
function demo() {
  const level2 = "middle";
  if (true) {
    const level3 = "inner";
    console.log(level1, level2, level3); // => outer middle inner
  }
  console.log(typeof level3); // => undefined
}
demo();

// Shadowing: an inner variable hides an outer one with the same name
const color = "blue";
{
  const color = "red";
  console.log(color); // => red
}
console.log(color); // => blue
