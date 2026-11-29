// Named import, with alias
import { TAX, withTax as addTax } from "./02-named-export.js";
console.log(TAX, addTax(200).toFixed(0)); // => 0.18 236
