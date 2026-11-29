// find returns the first matching item; findIndex its position
const users = [{ id: 1, name: "A" }, { id: 2, name: "B" }];
console.log(users.find((u) => u.id === 2)); // => { id: 2, name: 'B' }
console.log(users.find((u) => u.id === 9)); // => undefined
console.log(users.findIndex((u) => u.id === 9)); // => -1
console.log([1, 2, 3, 4].findLast((n) => n % 2 === 1)); // => 3
// filter returns all matches; find stops at the first
