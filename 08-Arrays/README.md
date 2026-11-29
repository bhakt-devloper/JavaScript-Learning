# 08. Arrays
| Mutates the array | Returns something new |
|---|---|
| push, pop, shift, unshift, splice, sort, reverse | slice, map, filter, concat, flat, toSorted, toReversed |

**React link:** never mutate state. Use `map`, `filter`, spread and `toSorted`.

## Files
- [`01-array-creation.js`](01-array-creation.js): Creating arrays
- [`02-array-indexing.js`](02-array-indexing.js): Indexing
- [`03-push-pop-shift-unshift.js`](03-push-pop-shift-unshift.js): End: push/pop. Start: unshift/shift (slower, items are re-indexed)
- [`04-slice-splice.js`](04-slice-splice.js): slice copies a range; splice edits the original
- [`05-map-filter-reduce.js`](05-map-filter-reduce.js): map transforms, filter selects, reduce combines
- [`06-forEach.js`](06-forEach.js): forEach runs a side effect per item and returns undefined
- [`07-find-findIndex.js`](07-find-findIndex.js): find returns the first matching item; findIndex its position
- [`08-some-every.js`](08-some-every.js): some: at least one passes. every: all pass.
- [`09-includes-indexOf.js`](09-includes-indexOf.js): includes returns boolean; indexOf returns a position
- [`10-sort-reverse.js`](10-sort-reverse.js): sort and reverse mutate; default sort compares strings
- [`11-flat-flatMap.js`](11-flat-flatMap.js): flat removes nesting; flatMap = map then flat(1)
- [`12-array-destructuring.js`](12-array-destructuring.js): Destructuring: unpack by position
- [`13-spread-operator.js`](13-spread-operator.js): Spread (...) expands items
- [`14-copying-references.js`](14-copying-references.js): Copies and references
- [`practice-questions.js`](practice-questions.js)

## Mini project
[`mini-project-marks-manager`](mini-project-marks-manager/): open `index.html`.
