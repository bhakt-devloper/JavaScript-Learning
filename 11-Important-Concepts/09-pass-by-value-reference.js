// Arguments are always passed by value; for objects the value is a reference
function change(num, obj, list) {
  num = 99;
  obj.name = "changed";   // mutates the shared object
  list = ["replaced"];    // only rebinds the local name
}
const n = 1, o = { name: "original" }, l = ["kept"];
change(n, o, l);
console.log(n, o.name, l); // => 1 changed [ 'kept' ]
