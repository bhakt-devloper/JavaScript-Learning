// import() loads on demand and returns a promise
const needsLogger = true;
if (needsLogger) {
  const { default: Logger } = await import("./03-default-export.js"); // top-level await
  console.log(new Logger().format("lazy")); // => [log] lazy
}
try { await import("./missing.js"); } catch (e) { console.log(e.code); } // => ERR_MODULE_NOT_FOUND
// React uses this for code splitting: lazy(() => import("./Page.js"))
