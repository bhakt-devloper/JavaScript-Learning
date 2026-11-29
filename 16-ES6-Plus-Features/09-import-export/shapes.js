// Export list with renaming, plus a default export
const square = (s) => s * s;
const rectangle = (w, h) => w * h;
export { square, rectangle as rect };
export default "shapes";
