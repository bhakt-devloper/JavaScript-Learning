// setTimeout(callback, delay, ...args): runs once, after at least `delay` ms
setTimeout((name) => console.log(`Hello ${name}`), 50, "Mira");
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
wait(100).then(() => console.log("waited"));

// Expected output:
//   Hello Mira
//   waited
