// Destructuring: unpack by position
const [first, , third = "none", ...rest] = ["a", "b", "c", "d", "e"];
console.log(first, third, rest); // => a c [ 'd', 'e' ]
const [x = 1, y = 2] = [10];
console.log(x, y); // => 10 2
// Same pattern as React: const [count, setCount] = useState(0)
const useFake = (v) => [v, (n) => n];
const [count] = useFake(0);
console.log(count); // => 0
