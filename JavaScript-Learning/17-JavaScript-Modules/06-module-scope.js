// Module scope: top-level names stay in the file; imports are read-only live bindings
import { count, increment } from "./utils/store.js";
console.log(count); // => 0
increment();
console.log(count); // => 1
try { count = 10; } catch (e) { console.log(e.name); } // => TypeError
console.log(this); // => undefined
