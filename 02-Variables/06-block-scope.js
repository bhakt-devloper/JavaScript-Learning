// Block Scope: let and const stay inside { }
if (true) {
  var visible = "var escapes";
  let hidden = "let stays";
}
console.log(visible); // => var escapes
console.log(typeof hidden); // => undefined

// Classic loop bug
const withVar = [];
for (var i = 0; i < 3; i++) withVar.push(() => i);
console.log(withVar.map((f) => f())); // => [ 3, 3, 3 ]

const withLet = [];
for (let j = 0; j < 3; j++) withLet.push(() => j); // new j per iteration
console.log(withLet.map((f) => f())); // => [ 0, 1, 2 ]
