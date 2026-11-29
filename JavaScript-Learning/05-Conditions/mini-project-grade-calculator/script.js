// Grade Calculator: validation + else-if chain
function getGrade(marks) {
  if (Number.isNaN(marks) || marks < 0 || marks > 100) return null;
  if (marks >= 90) return "A+";
  else if (marks >= 75) return "A";
  else if (marks >= 60) return "B";
  else if (marks >= 40) return "C";
  return "F";
}

document.querySelector("#form").addEventListener("submit", (event) => {
  event.preventDefault();
  const raw = document.querySelector("#marks").value;
  const grade = raw === "" ? null : getGrade(Number(raw));
  document.querySelector("#result").textContent =
    grade ? `Grade: ${grade} (${grade === "F" ? "Fail" : "Pass"})` : "Enter a number from 0 to 100.";
});
