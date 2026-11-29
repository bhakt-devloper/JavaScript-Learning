// Literal for one-off data; class for many objects with shared behaviour
class Task {
  constructor(title) { this.title = title; this.done = false; }
  toggle() { this.done = !this.done; }
}
const tasks = ["Read", "Code"].map((t) => new Task(t));
tasks[0].toggle();
console.log(tasks.filter((t) => t.done).map((t) => t.title)); // => [ 'Read' ]
console.log(JSON.stringify(tasks[0])); // => {"title":"Read","done":true}
