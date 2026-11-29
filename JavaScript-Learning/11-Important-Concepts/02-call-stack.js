// Call Stack: last in, first out record of active calls
const trace = [];
function c() { trace.push("in c"); }
function b() { trace.push("in b"); c(); trace.push("out b"); }
function a() { trace.push("in a"); b(); trace.push("out a"); }
a();
console.log(trace); // => [ 'in a', 'in b', 'in c', 'out b', 'out a' ]
// Stack at deepest point: global -> a -> b -> c
// Stack traces and overflow: see 14-Synchronous-JavaScript
