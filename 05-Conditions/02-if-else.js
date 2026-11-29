// if-else: exactly one of two branches runs
const login = (password) => {
  if (password.length >= 8) {
    return "Accepted";
  } else {
    return "Too short";
  }
};
console.log(login("secret")); // => Too short
console.log(login("long-secret")); // => Accepted
