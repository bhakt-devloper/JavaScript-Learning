// Before and after
const res = { data: null };
const oldWay = res && res.data && res.data.user && res.data.user.name;
const newWay = res.data?.user?.name;
console.log(oldWay, newWay); // => null undefined
// Note the difference: && returns the falsy value, ?. returns undefined
