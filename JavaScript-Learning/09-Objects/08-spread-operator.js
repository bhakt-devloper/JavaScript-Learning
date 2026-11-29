// Object spread: later keys win
const base = { a: 1, b: 2 };
console.log({ ...base, b: 3 }); // => { a: 1, b: 3 }
console.log({ b: 3, ...base }); // => { b: 2, a: 1 }
const isPro = false;
console.log({ ...base, ...(isPro && { badge: true }) }); // => { a: 1, b: 2 }
const { b, ...withoutB } = base; // remove a key without mutating
console.log(withoutB); // => { a: 1 }
