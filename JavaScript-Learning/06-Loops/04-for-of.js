// for-of: values from any iterable
for (const ch of "JS") console.log(ch);
const scores = new Map([["Ana", 90], ["Ben", 80]]);
for (const [name, score] of scores) console.log(`${name}: ${score}`);

// Index and value together
for (const [i, v] of ["x", "y"].entries()) console.log(i, v);
// A plain object is not iterable: use Object.entries(obj)

// Expected output:
//   J
//   S
//   Ana: 90
//   Ben: 80
//   0 x
//   1 y
