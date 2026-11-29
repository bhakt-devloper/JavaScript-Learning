// Private fields (#) cannot be touched from outside
class Wallet {
  #balance = 0;
  add(amount) {
    if (amount <= 0) throw new RangeError("Amount must be positive");
    this.#balance += amount;
  }
  get balance() { return this.#balance; }
}
const w = new Wallet();
w.add(50);
console.log(w.balance, Object.keys(w)); // => 50 []
