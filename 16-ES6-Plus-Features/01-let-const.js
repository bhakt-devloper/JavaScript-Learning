// Before: var-based private scope. After: a plain block.
(function () { var old = "ES5 needed a function"; console.log(old); })(); // => ES5 needed a function
{
  const modern = "a block is enough";
  console.log(modern); // => a block is enough
}
