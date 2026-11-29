// async functions return promises; await pauses only that function
const delay = (value, ms) => new Promise((r) => setTimeout(() => r(value), ms));
async function main() {
  const a = await delay(1, 30);       // sequential
  const b = await delay(2, 30);
  const [c, d] = await Promise.all([delay(3, 30), delay(4, 30)]); // parallel
  return a + b + c + d;
}
console.log(main() instanceof Promise); // => true
main().then((sum) => console.log(sum));
