// Common leaks: forgotten timers, listeners, endless caches, accidental globals
class LimitedCache {
  #data = new Map();
  constructor(limit) { this.limit = limit; }
  set(k, v) {
    this.#data.set(k, v);
    if (this.#data.size > this.limit) this.#data.delete(this.#data.keys().next().value);
  }
  keys() { return [...this.#data.keys()]; }
}
const cache = new LimitedCache(2);
["a", "b", "c"].forEach((k) => cache.set(k, 1));
console.log(cache.keys()); // => [ 'b', 'c' ]
const id = setInterval(() => {}, 1000);
clearInterval(id); // release what you start
if (typeof process !== "undefined") console.log(process.memoryUsage().heapUsed > 0); // => true
