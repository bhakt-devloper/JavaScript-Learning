// Modules keep code organised, reusable and private by default
import { greet } from "./utils/greetings.js"; // the .js extension is required
console.log(greet("module")); // => Hello, module
console.log(typeof require); // => undefined
