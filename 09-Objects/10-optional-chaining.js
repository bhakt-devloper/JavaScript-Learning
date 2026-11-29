// Optional chaining with object data, such as API responses
const response = { data: { users: [{ name: "Kia" }, {}] } };
console.log(response.data?.users?.[0]?.name); // => Kia
console.log(response.data?.users?.[1]?.name?.toUpperCase()); // => undefined
console.log(response.error?.message ?? "No error"); // => No error
const names = response.data.users.map((u) => u?.name ?? "Anonymous");
console.log(names); // => [ 'Kia', 'Anonymous' ]
