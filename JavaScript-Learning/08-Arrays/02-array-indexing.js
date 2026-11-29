// Indexing
const days = ["Mon", "Tue", "Wed"];
console.log(days[0], days.at(-1)); // => Mon Wed
console.log(days[5]); // => undefined
days[1] = "Tuesday";
console.log(days); // => [ 'Mon', 'Tuesday', 'Wed' ]
days.length = 1; // truncates
console.log(days); // => [ 'Mon' ]
