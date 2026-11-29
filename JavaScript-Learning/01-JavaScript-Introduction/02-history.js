// History of JavaScript
const milestones = [
  { year: 1995, event: "Brendan Eich creates it at Netscape (Mocha, LiveScript, JavaScript)" },
  { year: 1997, event: "ECMAScript 1 standard" },
  { year: 2005, event: "Ajax becomes popular" },
  { year: 2009, event: "ES5 and Node.js" },
  { year: 2013, event: "React is released" },
  { year: 2015, event: "ES6 / ES2015: let, const, classes, modules, promises" },
  { year: 2017, event: "ES2017: async/await" },
  { year: 2020, event: "ES2020: ?. and ?? and BigInt" },
];

for (const { year, event } of milestones) {
  console.log(`${year}: ${event}`);
}
// Since 2015 a new ECMAScript edition is published every year.

// Expected output:
//   1995: Brendan Eich creates it at Netscape (Mocha, LiveScript, JavaScript)
//   1997: ECMAScript 1 standard
//   2005: Ajax becomes popular
//   2009: ES5 and Node.js
//   2013: React is released
//   2015: ES6 / ES2015: let, const, classes, modules, promises
//   2017: ES2017: async/await
//   2020: ES2020: ?. and ?? and BigInt
