// Searching
const line = "learn js, love js";
console.log(line.includes("love")); // => true
console.log(line.startsWith("learn"), line.endsWith("js")); // => true true
console.log(line.indexOf("js"), line.lastIndexOf("js")); // => 6 15
console.log(line.indexOf("python")); // => -1
console.log(line.search(/lo/)); // => 10
console.log(line.match(/js/g)); // => [ 'js', 'js' ]
console.log([...line.matchAll(/l\w+/g)].map((m) => m[0])); // => [ 'learn', 'love' ]
