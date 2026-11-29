// Nested conditions vs guard clauses
function nested(user) {
  if (user) {
    if (user.active) {
      if (user.role === "admin") return "Welcome admin";
      else return "Welcome";
    } else return "Inactive";
  } else return "No user";
}
// Same logic, flatter and easier to read
function guarded(user) {
  if (!user) return "No user";
  if (!user.active) return "Inactive";
  return user.role === "admin" ? "Welcome admin" : "Welcome";
}
const admin = { active: true, role: "admin" };
console.log(nested(admin)); // => Welcome admin
console.log(guarded(null)); // => No user
