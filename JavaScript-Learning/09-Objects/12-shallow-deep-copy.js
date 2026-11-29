// Shallow vs deep copy
const profile = { name: "Uma", joined: new Date(2024, 0, 1), tags: ["a"] };
const shallow = { ...profile };
const deep = structuredClone(profile);
const viaJson = JSON.parse(JSON.stringify(profile));
profile.tags.push("b");
console.log(shallow.tags); // => [ 'a', 'b' ]
console.log(deep.tags); // => [ 'a' ]
console.log(deep.joined instanceof Date, typeof viaJson.joined); // => true string
// JSON copying drops undefined and functions; structuredClone throws on functions
