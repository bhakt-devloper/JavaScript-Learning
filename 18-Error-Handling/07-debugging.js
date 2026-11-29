// Debugging tools
const orders = [{ id: 1, total: 50 }, { id: 2, total: "70" }];
console.table(orders);
console.log(typeof orders[1].total); // => string
console.assert(orders.every((o) => typeof o.total === "number"), "A total is not a number");
console.time("sum");
const total = orders.reduce((s, o) => s + Number(o.total), 0);
console.timeEnd("sum");
console.log(total); // => 120
// In VS Code: click beside a line number for a breakpoint, press F5, then step through.
// The `debugger;` statement pauses when developer tools are open.
