// Operation not allowed for this value
const tryIt = (fn) => { try { fn(); } catch (e) { console.log(e.name); } };
tryIt(() => null.length); // => TypeError
tryIt(() => { const x = 5; x(); });
tryIt(() => { const y = 1; y = 2; });
// Prevent with ?. and input checks
