// Order follows calls, not the order of definitions
function second() { console.log("second"); }
function first() { console.log("first"); second(); console.log("back in first"); }
console.log("start"); // => start
first();
console.log("end"); // => end
