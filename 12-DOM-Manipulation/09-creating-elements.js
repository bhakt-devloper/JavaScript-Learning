// createElement, then configure, then insert
const card = document.createElement("article");
card.className = "card";
const heading = document.createElement("h3");
heading.textContent = "New card";
card.append(heading);
sandbox.append(card);
console.log(sandbox.innerHTML);
// Many items: build in a DocumentFragment and append once
const fragment = document.createDocumentFragment();
for (let i = 1; i <= 3; i++) {
  const p = document.createElement("p");
  p.textContent = `Row ${i}`;
  fragment.append(p);
}
sandbox.append(fragment);
