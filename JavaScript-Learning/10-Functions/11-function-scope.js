// Functions as private workspaces
const rate = 0.18;
function bill(amount) {
  const tax = amount * rate; // reads outer, keeps tax private
  function format(value) { return `₹${value.toFixed(2)}`; }
  return format(amount + tax);
}
console.log(bill(100)); // => ₹118.00
console.log(typeof tax, typeof format); // => undefined undefined
