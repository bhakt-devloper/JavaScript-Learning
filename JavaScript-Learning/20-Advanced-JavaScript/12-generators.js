// function* pauses at yield and resumes on next()
function* ids() { let id = 1; while (true) yield id++; } // lazy and endless
const gen = ids();
console.log(gen.next().value, gen.next().value); // => 1 2
function* letters() { yield "a"; yield* ["b", "c"]; return "end"; }
console.log([...letters()]); // => [ 'a', 'b', 'c' ]
