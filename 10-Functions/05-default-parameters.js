// Defaults apply when the argument is undefined
const order = (item = "tea", qty = 1, note = `${qty} x ${item}`) => note;
console.log(order()); // => 1 x tea
console.log(order("coffee", 2)); // => 2 x coffee
console.log(order(undefined, 3)); // => 3 x tea
const config = ({ port = 3000 } = {}) => port; // safe with no argument
console.log(config(), config({ port: 80 })); // => 3000 80
