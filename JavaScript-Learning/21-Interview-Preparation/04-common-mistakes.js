// Mistake -> fix
const nums = [10, 1, 5];
console.log([...nums].sort()); // => [ 1, 10, 5 ]
console.log([...nums].sort((a, b) => a - b)); // => [ 1, 5, 10 ]

const user = { name: "Q", tags: [] };
const copy = { ...user }; // mistake: tags is shared
copy.tags.push("x");
console.log(user.tags.length); // => 1
const safe = { ...user, tags: [...user.tags] };
safe.tags.push("y");
console.log(user.tags.length); // => 1

const getAsync = async () => 5;
console.log(getAsync() + 1); // => [object Promise]1
getAsync().then((v) => console.log(v + 1)); // fixed
// Also: forgetting return in braces, mutating state, skipping response.ok
