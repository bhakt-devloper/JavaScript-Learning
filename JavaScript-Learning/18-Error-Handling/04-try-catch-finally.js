// finally always runs, even after return
function parse(text) {
  try {
    return JSON.parse(text);
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error; // rethrow the unexpected
    return null;
  } finally {
    console.log("parse finished");
  }
}
console.log(parse('{"a":1}')); // "parse finished" prints first, then { a: 1 }
console.log(parse("oops"));

// Expected output:
//   parse finished
//   { a: 1 }
//   parse finished
//   null
