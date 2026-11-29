// BigInt: integers of any size, written with n
const big = 9007199254740993n;
console.log(big); // => 9007199254740993n
console.log(big + 1n); // => 9007199254740994n
console.log(7n / 2n); // => 3n
console.log(typeof big); // => bigint
console.log(10n > 5, 10n == 10, 10n === 10); // => true true false
try { console.log(1n + 1); } catch (e) { console.log(e.name); } // => TypeError
