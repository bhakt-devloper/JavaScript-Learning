// String type: text in '', "" or backticks
const single = 'It is "quoted"';
const multi = `Line 1
Line 2`;
console.log(single); // => It is "quoted"
console.log(multi.split("\n").length); // => 2
console.log("😀".length); // => 2
console.log([..."😀"].length); // => 1
// length counts UTF-16 code units. See 07-Strings for methods.
