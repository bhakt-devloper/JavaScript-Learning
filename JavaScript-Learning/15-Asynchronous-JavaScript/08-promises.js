// A Promise represents a future result
const checkStock = (qty) =>
  new Promise((resolve, reject) => {
    setTimeout(() => (qty > 0 ? resolve("In stock") : reject(new Error("Sold out"))), 20);
  });
checkStock(2).then((msg) => console.log(msg));
checkStock(0).catch((err) => console.log(err.message));

// Expected output:
//   In stock
//   Sold out
