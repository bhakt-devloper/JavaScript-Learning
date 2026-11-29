// Event loop: when the stack is empty, drain microtasks, then take one task
console.log("1 sync"); // => 1 sync
setTimeout(() => console.log("4 task"), 0);
Promise.resolve().then(() => console.log("3 microtask"));
console.log("2 sync"); // => 2 sync

async function demo() {
  console.log("inside async before await"); // => inside async before await
  await null;
  console.log("after await (microtask)");
}
demo();
