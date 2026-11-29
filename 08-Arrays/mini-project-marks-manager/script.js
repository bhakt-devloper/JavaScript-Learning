// Student Marks Manager: state array + render function (the idea behind React)
let students = [];
const $ = (selector) => document.querySelector(selector);

function render() {
  $("#list").replaceChildren(...students.map((student) => {
    const li = document.createElement("li");
    const remove = document.createElement("button");
    li.textContent = `${student.name}: ${student.marks} `;
    remove.textContent = "Remove";
    remove.addEventListener("click", () => {
      students = students.filter((s) => s.id !== student.id);
      render();
    });
    li.append(remove);
    return li;
  }));
  if (students.length === 0) {
    $("#summary").textContent = "Add a student to see the summary.";
    return;
  }
  const total = students.reduce((sum, s) => sum + s.marks, 0);
  const top = students.reduce((best, s) => (s.marks > best.marks ? s : best));
  const passed = students.filter((s) => s.marks >= 40).length;
  $("#summary").textContent =
    `Average ${(total / students.length).toFixed(1)}. Top: ${top.name}. Passed: ${passed}/${students.length}.`;
}

$("#form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = $("#name").value.trim();
  if (!name) return;
  students = [...students, { id: Date.now() + Math.random(), name, marks: Number($("#marks").value) }];
  event.target.reset();
  render();
});
$("#sort").addEventListener("click", () => {
  students = students.toSorted((a, b) => b.marks - a.marks);
  render();
});
render();
