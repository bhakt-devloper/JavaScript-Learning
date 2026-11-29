// Each then returns a new promise; return values pass along
Promise.resolve(2)
  .then((n) => n * 5)
  .then((n) => new Promise((r) => setTimeout(() => r(n + 1), 10))) // waits
  .then((n) => { console.log(n); throw new Error("stop"); })
  .catch((e) => { console.log(e.message); return "recovered"; })
  .then((v) => console.log(v));
// Forgetting `return` inside then breaks the chain

// Expected output:
//   11
//   stop
//   recovered
