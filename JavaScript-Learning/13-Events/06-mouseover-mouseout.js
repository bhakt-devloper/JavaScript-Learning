// mouseover/out bubble and fire for children; mouseenter/leave do not
sandbox.innerHTML = "<div style='padding:24px;border:2px solid'>Parent <span style='background:gold'>child</span></div>";
const div = sandbox.querySelector("div");
for (const type of ["mouseover", "mouseout", "mouseenter", "mouseleave"]) {
  div.addEventListener(type, (e) => console.log(`${type} from ${e.target.tagName}`));
}
