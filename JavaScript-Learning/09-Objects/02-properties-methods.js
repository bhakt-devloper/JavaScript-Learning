// Properties hold values; methods are function properties
const account = {
  owner: "Dev",
  balance: 500,
  deposit(amount) { this.balance += amount; return this; },
};
account.deposit(100).deposit(50); // returning this enables chaining
console.log(account.balance); // => 650
account.branch = "Pune";
delete account.owner;
console.log("owner" in account, "branch" in account); // => false true
