# 13. Events
Events report what the user or browser did. Open `playground.html`, choose a lesson and interact with it.

- `input` fires on every edit; `change` fires when the edit is committed.
- `preventDefault` stops the browser's action; `stopPropagation` stops travel through the DOM.
- `event.target` is where it started; `event.currentTarget` is the element with the listener.

## Files
- [`01-click.js`](01-click.js): click and double click
- [`02-input.js`](02-input.js): input: fires on every change while typing
- [`03-change.js`](03-change.js): change: fires after a value is committed (blur, Enter, selection)
- [`04-submit.js`](04-submit.js): submit: listen on the form, so Enter works too
- [`05-keydown-keyup.js`](05-keydown-keyup.js): keydown repeats while held; keyup fires once on release
- [`06-mouseover-mouseout.js`](06-mouseover-mouseout.js): mouseover/out bubble and fire for children; mouseenter/leave do not
- [`07-addEventListener.js`](07-addEventListener.js): Several listeners, plus options
- [`08-removeEventListener.js`](08-removeEventListener.js): Removal needs the SAME function reference
- [`09-preventDefault.js`](09-preventDefault.js): preventDefault cancels the browser's built-in action
- [`10-stopPropagation.js`](10-stopPropagation.js): stopPropagation keeps ancestors from receiving the event
- [`11-event-object.js`](11-event-object.js): The event object describes what happened
- [`12-event-delegation.js`](12-event-delegation.js): Delegation with data attributes: a toolbar
- [`practice-questions.js`](practice-questions.js)

## Mini project
[`mini-project-interactive-counter`](mini-project-interactive-counter/): open `index.html`.
