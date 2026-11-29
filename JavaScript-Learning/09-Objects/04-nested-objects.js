// Nested objects and arrays of objects
const company = {
  name: "Acme",
  address: { city: "Indore", geo: { lat: 22.7 } },
  staff: [{ name: "Tara", skills: ["js", "css"] }],
};
console.log(company.address.geo.lat); // => 22.7
console.log(company.staff[0].skills[1]); // => css

// Immutable nested update: copy every level you change
const moved = { ...company, address: { ...company.address, city: "Bhopal" } };
console.log(company.address.city, moved.address.city); // => Indore Bhopal
