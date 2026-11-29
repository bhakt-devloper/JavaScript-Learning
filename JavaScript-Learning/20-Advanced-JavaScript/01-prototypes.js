// Every object can inherit from another object: its prototype
const animal = { eats: true, walk() { return `${this.name} walks`; } };
const dog = Object.create(animal);
dog.name = "Bruno";
console.log(dog.eats, dog.walk()); // => true Bruno walks
console.log(Object.getPrototypeOf(dog) === animal); // => true
console.log(Object.hasOwn(dog, "eats")); // => false
