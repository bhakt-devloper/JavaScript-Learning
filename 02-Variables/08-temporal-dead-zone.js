// Temporal Dead Zone: from entering a scope until the let/const line runs
let name = "outer";
{
  try {
    console.log(name); // inner `name` exists here but is not initialized
  } catch (error) {
    console.log(error.message); // => Cannot access 'name' before initialization
  }
  let name = "inner";
  console.log(name); // => inner
}

// TDZ is about time, not position: this works because the call happens later
const read = () => later;
const later = "ready";
console.log(read()); // => ready
