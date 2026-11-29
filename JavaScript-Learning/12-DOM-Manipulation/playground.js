// Loads one lesson per page load (?lesson=file.js) and mirrors console.log on the page
const sandbox = document.querySelector("#sandbox");
const select = document.querySelector("#lesson");
const output = document.querySelector("#output");
const originalLog = console.log;
console.log = (...args) => {
  originalLog(...args);
  output.textContent += args.map((a) => (typeof a === "object" ? JSON.stringify(a) : String(a))).join(" ") + "\n";
};
select.addEventListener("change", () => {
  location.search = `?lesson=${encodeURIComponent(select.value)}`;
});
const chosen = new URLSearchParams(location.search).get("lesson");
if ([...select.options].some((o) => o.value && o.value === chosen)) {
  select.value = chosen;
  const script = document.createElement("script");
  script.src = chosen;
  document.body.append(script);
}
