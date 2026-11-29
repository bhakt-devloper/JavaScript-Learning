// race: first to settle wins, useful for timeouts
const slow = new Promise((r) => setTimeout(() => r("data"), 100));
const timeout = (ms) => new Promise((_, reject) => setTimeout(() => reject(new Error("Timed out")), ms));
Promise.race([slow, timeout(20)])
  .then((v) => console.log(v))
  .catch((e) => console.log(e.message));
// race does not cancel the loser; use AbortSignal for fetch

// Expected output:
//   Timed out
