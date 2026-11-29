// How closures work: functions keep a live link to variables, not a snapshot
let live = 1;
const read = () => live;
live = 2;
console.log(read()); // => 2

// Stale closure (a frequent React hooks bug)
function render(count) { return () => count; }
const oldHandler = render(0);
const newHandler = render(1);
console.log(oldHandler(), newHandler()); // => 0 1
