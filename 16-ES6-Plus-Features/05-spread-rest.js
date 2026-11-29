// Same dots, opposite jobs
const wrap = (fn) => (...args) => fn(...args); // rest, then spread
console.log(wrap(Math.max)(4, 9, 2)); // => 9
const [head, ...tail] = [1, 2, 3];      // rest
console.log([...tail, head]); // => [ 2, 3, 1 ]
