// Named exports: inline or in a list
export const TAX = 0.18;
export function withTax(amount) { return amount * (1 + TAX); }
const currency = "INR";
export { currency };
console.log(withTax(100).toFixed(0), currency); // => 118 INR
