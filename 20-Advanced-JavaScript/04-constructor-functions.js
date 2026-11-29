// Called with new: creates an object, links the prototype, returns it
function Book(title) {
  if (!new.target) throw new Error("Use new");
  this.title = title;
}
Book.prototype.describe = function () { return `Book: ${this.title}`; };
const a = new Book("A"), b = new Book("B");
console.log(a.describe()); // => Book: A
console.log(a.describe === b.describe, a instanceof Book); // => true true
