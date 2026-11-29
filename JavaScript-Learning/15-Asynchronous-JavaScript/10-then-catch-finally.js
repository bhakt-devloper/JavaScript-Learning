// then: success. catch: failure. finally: always (cleanup)
let loading = true;
Promise.reject(new Error("Server down"))
  .then(() => console.log("skipped"))
  .catch((e) => console.log("Caught:", e.message))
  .finally(() => { loading = false; console.log("loading:", loading); });

// Expected output:
//   Caught: Server down
//   loading: false
