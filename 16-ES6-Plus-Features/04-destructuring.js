// Mixed destructuring of API-like data
const payload = { page: 1, results: [{ title: "First", author: { name: "Lee" } }] };
const { page, results: [{ title, author: { name } }] } = payload;
console.log(page, title, name); // => 1 First Lee
for (const [key, value] of Object.entries({ a: 1 })) console.log(key, value); // => a 1
