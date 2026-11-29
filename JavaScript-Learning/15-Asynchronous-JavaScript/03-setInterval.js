// setInterval repeats until cleared
let ticks = 0;
const id = setInterval(() => {
  console.log(`tick ${++ticks}`);
  if (ticks === 3) clearInterval(id);
}, 50);

// Expected output:
//   tick 1
//   tick 2
//   tick 3
