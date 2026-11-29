// Optional Chaining ?.: stop safely at null or undefined
const user = { profile: { name: "Neel" }, tags: null };
console.log(user.profile?.name); // => Neel
console.log(user.address?.city); // => undefined
console.log(user.tags?.[0]); // => undefined
console.log(user.logout?.()); // => undefined
console.log(user.address?.city ?? "Unknown"); // => Unknown
// It does not protect an undeclared variable, and it cannot be assigned to
