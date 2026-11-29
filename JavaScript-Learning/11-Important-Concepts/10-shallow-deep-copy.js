// How a deep copy works: recurse into every nested value
function deepCopy(value) {
  if (value === null || typeof value !== "object") return value;
  if (Array.isArray(value)) return value.map(deepCopy);
  return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, deepCopy(v)]));
}
const source = { list: [{ v: 1 }], hi: () => "hi" };
const copy = deepCopy(source);
copy.list[0].v = 2;
console.log(source.list[0].v, copy.hi()); // => 1 hi
// Handles plain data only. Use structuredClone for Date, Map, Set and cycles.
