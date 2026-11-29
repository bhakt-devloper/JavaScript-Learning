// break exits the loop; continue skips to the next iteration
const result = [];
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) continue;
  if (i > 7) break;
  result.push(i);
}
console.log(result); // => [ 1, 3, 5, 7 ]
// forEach cannot use break. Use for-of, some() or find().
