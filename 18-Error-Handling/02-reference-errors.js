// Using a name that does not exist
try { console.log(unknownName); } catch (e) { console.log(e.message); } // => unknownName is not defined
console.log(typeof unknownName); // => undefined
