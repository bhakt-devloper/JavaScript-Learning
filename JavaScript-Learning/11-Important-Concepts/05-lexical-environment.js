// Lexical Environment = environment record (local names) + link to the outer one
const g = 1;
function outer() {
  const o = 2;
  return function inner() {
    const i = 3;
    return i + o + g; // inner record -> outer record -> global record
  };
}
console.log(outer()()); // => 6
// A new environment is created for each call and each block with let/const
