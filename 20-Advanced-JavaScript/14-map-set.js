// Map: any key type, keeps order, has size. Set: unique values.
const key = { id: 1 };
const map = new Map([[key, "object key"], [1, "number"], ["1", "string"]]);
console.log(map.size, map.get(key), map.get(1)); // => 3 object key number
const a = new Set([1, 2, 3, 3]), b = new Set([3, 4]);
console.log(a.size, a.has(2)); // => 3 true
console.log([...a].filter((x) => b.has(x))); // => [ 3 ]
