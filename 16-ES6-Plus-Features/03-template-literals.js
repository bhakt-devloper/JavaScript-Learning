// Before and after: building markup text
const title = "Tea", price = 20;
const oldWay = "<li>" + title + ": ₹" + price + "</li>";
const newWay = `<li>${title}: ₹${price}</li>`;
console.log(oldWay === newWay); // => true
console.log(newWay); // => <li>Tea: ₹20</li>
