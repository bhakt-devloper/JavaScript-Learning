// Parameters are names in the definition; arguments are values in the call
function info(a, b) {
  return `${a},${b},${arguments.length}`;
}
console.log(info(1)); // => 1,undefined,1
console.log(info(1, 2, 3)); // => 1,2,3
console.log(info.length); // => 2
// For many options, pass one object
const createUser = ({ name, role }) => `${name}:${role}`;
console.log(createUser({ role: "dev", name: "Ed" })); // => Ed:dev
