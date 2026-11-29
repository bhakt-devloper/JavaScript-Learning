// Text Analyzer: live statistics
const input = document.querySelector("#text");
const stats = document.querySelector("#stats");

function analyze(text) {
  const words = text.toLowerCase().match(/[\p{L}\p{M}\p{N}']+/gu) ?? [];
  const counts = new Map();
  for (const word of words) counts.set(word, (counts.get(word) ?? 0) + 1);
  const top = [...counts].sort((a, b) => b[1] - a[1])[0];
  return {
    Characters: [...text].length,
    "Without spaces": [...text.replace(/\s/g, "")].length,
    Words: words.length,
    Sentences: text.split(/[.!?]+/).filter((s) => s.trim()).length,
    "Most used word": top ? `${top[0]} (${top[1]})` : "none yet",
  };
}

function render() {
  stats.replaceChildren(...Object.entries(analyze(input.value)).map(([label, value]) => {
    const li = document.createElement("li");
    li.textContent = `${label}: ${value}`;
    return li;
  }));
}
input.addEventListener("input", render);
render();
