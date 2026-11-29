// Async callbacks, using the error-first style common in Node
function loadUser(id, callback) {
  setTimeout(() => {
    if (id <= 0) return callback(new Error("Invalid id"));
    callback(null, { id, name: "Noor" });
  }, 20);
}
loadUser(1, (err, user) => console.log(err?.message ?? user.name));
loadUser(-1, (err, user) => console.log(err?.message ?? user.name));

// Expected output:
//   Noor
//   Invalid id
