# 19. Browser Storage
**Run:** open `playground.html` in a browser (a local server such as Live Server is needed for cookies).

| | localStorage | sessionStorage | Cookie |
|---|---|---|---|
| Lifetime | until cleared | until tab closes | expiry date or session |
| Sent to server | no | no | yes |
| Size (approx.) | 5 MB | 5 MB | 4 KB |

Never store passwords or sensitive tokens in storage that scripts can read.
Lessons use keys starting with `lesson:`.

## Files
- [`01-localStorage.js`](01-localStorage.js): localStorage persists across reloads; values are always strings
- [`02-sessionStorage.js`](02-sessionStorage.js): sessionStorage: same API, separate per tab
- [`03-setItem.js`](03-setItem.js): setItem(key, value) converts values to strings and may throw (quota, privacy mode)
- [`04-getItem.js`](04-getItem.js): getItem returns null for a missing key
- [`05-removeItem.js`](05-removeItem.js): removeItem deletes one key
- [`06-clear.js`](06-clear.js): clear() wipes EVERY key for this origin, so use sessionStorage for the demo
- [`07-json-stringify.js`](07-json-stringify.js): Save objects and arrays as JSON text
- [`08-json-parse.js`](08-json-parse.js): Parse defensively: stored data may be missing or damaged
- [`09-cookies-basics.js`](09-cookies-basics.js): Cookies: small values sent with requests
- [`practice-questions.js`](practice-questions.js)

## Mini project
[`mini-project-notes-app`](mini-project-notes-app/): open `index.html`.
