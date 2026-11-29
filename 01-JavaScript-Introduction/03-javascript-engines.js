// JavaScript Engines: programs that parse and execute JavaScript
// V8             -> Chrome, Edge, Node.js, Deno
// SpiderMonkey   -> Firefox
// JavaScriptCore -> Safari, Bun

// Pipeline: source -> parser -> AST -> interpreter (bytecode) -> JIT compiler (machine code)

// Engine vs Runtime:
//   Engine  = runs the language (objects, functions, memory)
//   Runtime = engine + extra APIs (browser: DOM, fetch; Node: fs, http)

const isNode = typeof process !== "undefined" && Boolean(process.versions?.node);
console.log(isNode ? `Node.js with V8 ${process.versions.v8}` : "Running in a browser");

// Engines optimise code that keeps a consistent object shape
const points = [{ x: 1, y: 2 }, { x: 3, y: 4 }]; // same keys, same order: good
console.log(points.reduce((sum, p) => sum + p.x + p.y, 0)); // => 10
