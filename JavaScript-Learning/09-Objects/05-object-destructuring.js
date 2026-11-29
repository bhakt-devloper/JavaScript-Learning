// Destructuring by property name
const user = { id: 7, name: "Zed", prefs: { theme: "dark" } };
const { name, id: userId, role = "member" } = user;
console.log(name, userId, role); // => Zed 7 member
const { prefs: { theme }, ...others } = user;
console.log(theme, Object.keys(others)); // => dark [ 'id', 'name' ]

// In parameters: the style React uses for props
const Card = ({ name, role = "guest" }) => `${name} (${role})`;
console.log(Card(user)); // => Zed (guest)
