// Before and after: keeping `this` in a callback
const es5 = { n: 2, run() { var self = this; return [1, 2].map(function (x) { return x * self.n; }); } };
const es6 = { n: 2, run() { return [1, 2].map((x) => x * this.n); } };
console.log(es5.run(), es6.run()); // => [ 2, 4 ] [ 2, 4 ]
