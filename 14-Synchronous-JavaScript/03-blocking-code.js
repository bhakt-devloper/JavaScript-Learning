// Blocking code delays everything else
function busyWait(ms) {
  const end = Date.now() + ms;
  while (Date.now() < end) {} // never do this in a real app
}
const start = Date.now();
setTimeout(() => console.log("timer waited at least 200ms:", Date.now() - start >= 200), 10);
busyWait(200);
console.log("blocking finished"); // => blocking finished
