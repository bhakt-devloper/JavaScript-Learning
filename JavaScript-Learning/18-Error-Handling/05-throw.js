// throw your own errors; always throw Error objects (they carry a stack)
function withdraw(balance, amount) {
  if (typeof amount !== "number") throw new TypeError("Amount must be a number");
  if (amount > balance) throw new RangeError("Insufficient funds");
  return balance - amount;
}
try { withdraw(100, 500); } catch (e) { console.log(`${e.name}: ${e.message}`); } // => RangeError: Insufficient funds
console.log(withdraw(100, 40)); // => 60
