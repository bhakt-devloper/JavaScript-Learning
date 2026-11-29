// Shorthand properties, methods and computed keys
const name = "Kit", field = "score";
const player = {
  name,
  [field]: 10,
  [`max_${field}`]: 100,
  show() { return `${this.name}:${this.score}/${this.max_score}`; },
};
console.log(player.show()); // => Kit:10/100
