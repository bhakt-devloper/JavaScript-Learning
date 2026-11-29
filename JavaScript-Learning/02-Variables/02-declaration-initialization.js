// Declaration, Initialization and Assignment
let city;               // declaration
console.log(city);      // => undefined
city = "Pune";          // initialization (first value)
city = "Delhi";         // reassignment
console.log(city);      // => Delhi

const pin = 411001;     // const must be initialized when declared
let x = 1, y = 2;       // legal, but one per line reads better
[x, y] = [y, x];        // swap with destructuring
console.log(x, y, pin); // => 2 1 411001

// Naming: camelCase, descriptive; UPPER_CASE for fixed configuration
const MAX_LOGIN_ATTEMPTS = 3;
const isLoggedIn = false;
console.log(MAX_LOGIN_ATTEMPTS, isLoggedIn); // => 3 false
