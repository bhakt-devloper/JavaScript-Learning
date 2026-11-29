// Assignment Operators
let n = 10;
n += 5; n -= 3; n *= 2; n /= 4; n **= 2;
console.log(n); // => 36

// Logical assignment (ES2021)
const settings = { theme: "", size: null, debug: true };
settings.theme ||= "light"; // assign if falsy
settings.size ??= 14;       // assign if null/undefined
settings.debug &&= false;   // assign if truthy
console.log(settings); // => { theme: 'light', size: 14, debug: false }
