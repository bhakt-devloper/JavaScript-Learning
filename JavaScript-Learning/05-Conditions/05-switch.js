// switch: compares with === ; break stops fall-through
function dayType(day) {
  switch (day) {
    case "Sat":
    case "Sun": // intentional fall-through
      return "Weekend";
    case "Fri":
      return "Almost";
    default:
      return "Weekday";
  }
}
console.log(dayType("Sun"), dayType("Mon")); // => Weekend Weekday

// Alternative: lookup object
const prices = { tea: 20, coffee: 40 };
console.log(prices["coffee"] ?? "Not sold"); // => 40
