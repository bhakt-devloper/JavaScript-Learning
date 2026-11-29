// clearTimeout cancels a pending timer: the core of debouncing
const pending = setTimeout(() => console.log("never printed"), 50);
clearTimeout(pending);

function debounce(fn, ms) {
  let id;
  return (...args) => { clearTimeout(id); id = setTimeout(() => fn(...args), ms); };
}
const search = debounce((q) => console.log("searching", q), 50);
search("r"); search("re"); search("react"); // only the last one runs

// Expected output:
//   searching react
