// States: pending -> fulfilled OR rejected. A settled promise never changes.
const p = new Promise((resolve, reject) => {
  resolve("first");
  reject(new Error("ignored"));
  resolve("also ignored");
});
console.log(p); // => Promise { 'first' }
console.log(new Promise(() => {})); // => Promise { <pending> }
p.then((v) => console.log(v));
