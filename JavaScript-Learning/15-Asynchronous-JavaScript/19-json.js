// JSON: a text format for data exchange
const data = { id: 1, tags: ["a"], skip: undefined, fn() {}, when: new Date(0) };
const text = JSON.stringify(data);
console.log(text); // => {"id":1,"tags":["a"],"when":"1970-01-01T00:00:00.000Z"}
console.log(JSON.parse(text).tags[0]); // => a
console.log(JSON.stringify({ a: 1 }, null, 2).split("\n").length); // => 3
try { JSON.parse("{bad}"); } catch (e) { console.log(e.name); } // => SyntaxError
// JSON needs double-quoted keys and strings, and no trailing commas
