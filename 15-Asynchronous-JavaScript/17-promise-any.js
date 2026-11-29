// any: first SUCCESS wins, e.g. mirror servers
const mirror = (name, ms, ok) => new Promise((res, rej) =>
  setTimeout(() => (ok ? res(name) : rej(new Error(name))), ms));
Promise.any([mirror("A", 10, false), mirror("B", 30, true)]).then((v) => console.log("used", v));
Promise.any([mirror("C", 10, false)]).catch((e) => console.log(e.name)); // AggregateError

// Expected output:
//   AggregateError
//   used B
