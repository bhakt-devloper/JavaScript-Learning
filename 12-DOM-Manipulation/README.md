# 12. DOM Manipulation
The DOM is the browser's live object tree of your HTML.

**Run:** open `playground.html` in a browser and choose a lesson. These files need a browser, not Node.

- `textContent` is safe for user input; `innerHTML` parses HTML and can allow script injection (XSS).
- `querySelectorAll` returns a static list; `getElementsByClassName` is live.

**React link:** React updates the DOM for you, but events, forms and refs build on these ideas.

## Files
- [`01-what-is-dom.js`](01-what-is-dom.js): DOM: Document Object Model
- [`02-dom-tree.js`](02-dom-tree.js): DOM Tree: nodes with parents and children (text is a node too)
- [`03-getElementById.js`](03-getElementById.js): getElementById: one element by id (no # sign)
- [`04-querySelector.js`](04-querySelector.js): querySelector: first match of any CSS selector
- [`05-querySelectorAll.js`](05-querySelectorAll.js): querySelectorAll: static NodeList of all matches
- [`06-innerHTML.js`](06-innerHTML.js): innerHTML reads and writes markup
- [`07-innerText.js`](07-innerText.js): innerText: rendered text only (respects CSS)
- [`08-textContent.js`](08-textContent.js): textContent: all text, including hidden elements
- [`09-creating-elements.js`](09-creating-elements.js): createElement, then configure, then insert
- [`10-append-prepend.js`](10-append-prepend.js): append/prepend accept several nodes or strings; appendChild takes one node
- [`11-remove-removeChild.js`](11-remove-removeChild.js): remove() is called on the element; removeChild() on its parent
- [`12-attributes.js`](12-attributes.js): Attributes (HTML) vs properties (DOM object)
- [`13-classList.js`](13-classList.js): classList: manage classes without overwriting the others
- [`14-styles.js`](14-styles.js): Inline styles, computed styles and CSS variables
- [`15-dom-traversing.js`](15-dom-traversing.js): Moving around the tree
- [`16-event-handling.js`](16-event-handling.js): Attach behaviour with addEventListener
- [`17-event-delegation.js`](17-event-delegation.js): Delegation: one parent listener handles current and future children
- [`18-event-bubbling.js`](18-event-bubbling.js): Bubbling: event travels from the target up to ancestors (default)
- [`19-event-capturing.js`](19-event-capturing.js): Capturing: ancestors are notified on the way DOWN
- [`20-event-propagation.js`](20-event-propagation.js): Propagation: capture -> target -> bubble
- [`practice-questions.js`](practice-questions.js)

## Mini project
[`mini-project-todo-list`](mini-project-todo-list/): open `index.html`.
