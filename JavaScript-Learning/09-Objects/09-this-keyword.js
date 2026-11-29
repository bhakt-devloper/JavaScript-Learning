// In a method, this = the object before the dot
const team = {
  name: "Falcons",
  members: ["A", "B"],
  list() {
    // arrow callback keeps the method's this
    return this.members.map((m) => `${m}@${this.name}`);
  },
};
console.log(team.list()); // => [ 'A@Falcons', 'B@Falcons' ]
const other = { name: "Hawks", members: ["C"], list: team.list };
console.log(other.list()); // => [ 'C@Hawks' ]
// Binding rules and arrows are covered in 11-Important-Concepts
