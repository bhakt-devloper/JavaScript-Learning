// all: results in input order, fails fast
const later = (v, ms) => new Promise((r) => setTimeout(() => r(v), ms));
Promise.all([later("slow", 40), later("fast", 10)]).then((r) => console.log(r));
Promise.all([later(1, 10), Promise.reject(new Error("one failed"))])
  .catch((e) => console.log(e.message));

// Expected output:
//   one failed
//   [ 'slow', 'fast' ]
