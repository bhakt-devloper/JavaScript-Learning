// Dot vs bracket access
const phone = { brand: "Nova", "screen size": 6.1 };
console.log(phone.brand); // => Nova
console.log(phone["screen size"]); // => 6.1
const key = "brand";
console.log(phone[key], phone.key); // => Nova undefined
console.log(Object.hasOwn(phone, "brand")); // => true
