// External JavaScript: reusable, cacheable and easier to maintain (loaded by external.html)
if (typeof document !== "undefined") {
  document.querySelector("#message").textContent = "Hello from an external file";
}
console.log("External script ran");
