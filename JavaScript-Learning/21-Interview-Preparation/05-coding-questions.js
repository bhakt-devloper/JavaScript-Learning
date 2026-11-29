// Practical coding questions with solutions
const reverse = (s) => [...s].reverse().join("");
console.log(reverse("code")); // => edoc

const unique = (list) => [...new Set(list)];
console.log(unique([1, 2, 2, 1])); // => [ 1, 2 ]

const groupBy = (list, key) => list.reduce((acc, item) => {
  (acc[item[key]] ??= []).push(item);
  return acc;
}, {});
console.log(Object.keys(groupBy([{ t: "a" }, { t: "b" }, { t: "a" }], "t"))); // => [ 'a', 'b' ]

function twoSum(nums, target) {
  const seen = new Map();
  for (const [i, n] of nums.entries()) {
    if (seen.has(target - n)) return [seen.get(target - n), i];
    seen.set(n, i);
  }
  return null;
}
console.log(twoSum([2, 7, 11, 15], 9)); // => [ 0, 1 ]

const curry = (fn) => function curried(...args) {
  return args.length >= fn.length ? fn(...args) : (...more) => curried(...args, ...more);
};
console.log(curry((a, b, c) => a + b + c)(1)(2)(3)); // => 6
