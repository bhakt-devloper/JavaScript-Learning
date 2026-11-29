// extends and super
class Employee {
  constructor(name) { this.name = name; }
  work() { return `${this.name} works`; }
}
class Developer extends Employee {
  constructor(name, language) { super(name); this.language = language; }
  work() { return `${super.work()} in ${this.language}`; } // override
}
console.log(new Developer("Jo", "JS").work()); // => Jo works in JS
// Prefer composition when the relationship is "has a" rather than "is a"
