// DOM Tree: nodes with parents and children (text is a node too)
sandbox.innerHTML = "<ul>\n  <li>One</li>\n  <li>Two</li>\n</ul>";
const list = sandbox.querySelector("ul");
console.log(list.childNodes.length); // 5 (includes whitespace text nodes)
console.log(list.children.length);   // 2 (elements only)
const walk = (node, depth = 0) => {
  console.log("-".repeat(depth) + node.tagName);
  [...node.children].forEach((child) => walk(child, depth + 1));
};
walk(list);
