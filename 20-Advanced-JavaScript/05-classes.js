// Class syntax: methods go on the prototype
class Rectangle {
  sides = 4; // field: one per instance
  constructor(w, h) { this.w = w; this.h = h; }
  area() { return this.w * this.h; }
}
console.log(new Rectangle(2, 3).area()); // => 6
console.log(typeof Rectangle); // => function
console.log(Object.hasOwn(Rectangle.prototype, "area")); // => true
