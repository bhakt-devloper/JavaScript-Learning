// Template Literals: interpolation and multi-line text
const item = "Pen", qty = 3, price = 12;
console.log(`${qty} x ${item} = ₹${qty * price}`); // => 3 x Pen = ₹36

// Tagged template: a function receives the parts
function highlight(parts, ...values) {
  return parts.reduce((out, part, i) =>
    out + part + (i < values.length ? `[${values[i]}]` : ""), "");
}
console.log(highlight`Hello ${item}!`); // => Hello [Pen]!
