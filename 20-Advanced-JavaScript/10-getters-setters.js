// Accessors look like properties but run code
class Temperature {
  constructor(c) { this.celsius = c; }
  get fahrenheit() { return this.celsius * 9 / 5 + 32; }
  set fahrenheit(f) { this.celsius = (f - 32) * 5 / 9; }
}
const t = new Temperature(100);
console.log(t.fahrenheit); // => 212
t.fahrenheit = 32;
console.log(t.celsius); // => 0
