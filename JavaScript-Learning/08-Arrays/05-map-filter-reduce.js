// map transforms, filter selects, reduce combines
const cart = [
  { name: "Book", price: 300, qty: 1 },
  { name: "Pen", price: 20, qty: 5 },
  { name: "Bag", price: 900, qty: 1 },
];
console.log(cart.map((i) => i.name)); // => [ 'Book', 'Pen', 'Bag' ]
console.log(cart.filter((i) => i.price > 100).length); // => 2
console.log(cart.reduce((sum, i) => sum + i.price * i.qty, 0)); // => 1300

// reduce can build objects: always give a starting value
const tally = ["a", "b", "a"].reduce((acc, k) => ({ ...acc, [k]: (acc[k] ?? 0) + 1 }), {});
console.log(tally); // => { a: 2, b: 1 }
