// static members belong to the class, not instances
class User {
  static count = 0;
  constructor(name) { this.name = name; User.count++; }
  static fromJSON(text) { return new User(JSON.parse(text).name); }
}
const u = User.fromJSON('{"name":"Pia"}');
console.log(u.name, User.count, typeof u.fromJSON); // => Pia 1 undefined
