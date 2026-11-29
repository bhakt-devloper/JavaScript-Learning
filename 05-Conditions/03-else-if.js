// else-if: first matching branch wins, so order matters
function slab(income) {
  if (income > 1000000) return "high";
  else if (income > 500000) return "middle";
  else if (income > 0) return "low";
  else return "none";
}
console.log(slab(1500000), slab(700000), slab(0)); // => high middle none
