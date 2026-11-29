// Callback hell: nested, repetitive and hard to handle errors
const step = (name, done) => setTimeout(() => done(name), 10);
step("login", (a) => {
  step("profile", (b) => {
    step("orders", (c) => console.log("nested:", a, b, c));
  });
});
// Flattened with promises
const stepP = (name) => new Promise((resolve) => step(name, resolve));
(async () => {
  const results = [await stepP("login"), await stepP("profile"), await stepP("orders")];
  console.log("flat:", ...results);
})();

// Expected output:
//   nested: login profile orders
//   flat: login profile orders
