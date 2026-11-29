// Conceptual questions with short answers
const qa = [
  ["== vs ===", "== coerces types first; === does not."],
  ["What is a closure?", "A function plus access to variables from where it was created."],
  ["null vs undefined", "Intentionally empty vs not assigned."],
  ["What is hoisting?", "Declarations are set up before execution; let/const stay in the TDZ."],
  ["map vs forEach", "map returns a new array; forEach returns undefined."],
  ["Event delegation?", "A parent listener handles children through bubbling."],
  ["Microtask vs task", "All microtasks run before the next task."],
  ["call, apply, bind", "Call now with list, call now with array, return a bound function."],
  ["Why immutability in React?", "New references make state changes detectable."],
  ["Prototype chain?", "The linked objects searched for a missing property."],
];
qa.forEach(([q, a], i) => console.log(`${i + 1}. ${q}\n   ${a}`));

// Expected output:
//   1. == vs ===
//      == coerces types first; === does not.
//   2. What is a closure?
//      A function plus access to variables from where it was created.
//   3. null vs undefined
//      Intentionally empty vs not assigned.
//   4. What is hoisting?
//      Declarations are set up before execution; let/const stay in the TDZ.
//   5. map vs forEach
//      map returns a new array; forEach returns undefined.
//   6. Event delegation?
//      A parent listener handles children through bubbling.
//   7. Microtask vs task
//      All microtasks run before the next task.
//   8. call, apply, bind
//      Call now with list, call now with array, return a bound function.
//   9. Why immutability in React?
//      New references make state changes detectable.
//   10. Prototype chain?
//      The linked objects searched for a missing property.
