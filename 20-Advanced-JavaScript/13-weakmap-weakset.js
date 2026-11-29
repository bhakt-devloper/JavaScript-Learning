// Weak collections hold object keys without preventing garbage collection
const meta = new WeakMap();
const seen = new WeakSet();
let node = { id: 1 };
meta.set(node, { clicks: 3 });
seen.add(node);
console.log(meta.get(node).clicks, seen.has(node)); // => 3 true
console.log(meta.size); // => undefined
node = null; // the entry may now be collected; weak collections are not iterable
