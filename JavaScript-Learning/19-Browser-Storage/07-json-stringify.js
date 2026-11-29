// Save objects and arrays as JSON text
const cart = [{ item: "Book", qty: 2 }];
localStorage.setItem("lesson:cart", JSON.stringify(cart));
console.log(localStorage.getItem("lesson:cart"));
