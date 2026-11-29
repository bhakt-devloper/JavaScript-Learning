// JavaScript in the Browser: window, document and Web APIs
if (typeof window === "undefined") {
  console.log("Open external.html, then paste this code into the browser console.");
} else {
  console.log(window.innerWidth);            // viewport width
  console.log(document.title);               // page title
  console.log(location.href);                // current URL
  console.log(navigator.language);           // e.g. en-IN
}
// ECMAScript provides: Array, Promise, Math...
// The browser provides: DOM, fetch, localStorage, timers...
