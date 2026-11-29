// Namespace import and re-naming
import label, * as shapes from "./shapes.js";
import { rect as rectangleArea } from "./shapes.js";
console.log(label, shapes.square(3), rectangleArea(2, 5)); // => shapes 9 10
