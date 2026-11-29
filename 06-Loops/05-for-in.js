// for-in: enumerable property keys (including inherited ones)
const base = { inherited: true };
const car = Object.create(base);
car.make = "Tata";
car.year = 2024;

const all = [];
for (const key in car) all.push(key);
console.log(all); // => [ 'make', 'year', 'inherited' ]

const own = all.filter((key) => Object.hasOwn(car, key));
console.log(own); // => [ 'make', 'year' ]
// Avoid for-in on arrays: keys are strings and extra properties appear
