// Asynchronous: start work now, handle the result later
console.log("order placed"); // => order placed
setTimeout(() => console.log("food delivered"), 100);
console.log("doing other things"); // => doing other things
