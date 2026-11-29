// Iterable: has [Symbol.iterator] returning { next() }
const range = {
  from: 1, to: 3,
  [Symbol.iterator]() {
    let current = this.from;
    const end = this.to;
    return { next: () => current <= end ? { value: current++, done: false } : { value: undefined, done: true } };
  },
};
console.log([...range]); // => [ 1, 2, 3 ]
