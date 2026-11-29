// Student Profile Manager: immutable object updates
let profile = { name: "Aarav", course: "B.Tech", city: "Jaipur" };

function render() {
  const items = Object.entries(profile).map(([key, value]) => {
    const li = document.createElement("li");
    li.textContent = `${key}: ${value}`;
    return li;
  });
  document.querySelector("#profile").replaceChildren(...items);
}

document.querySelector("#form").addEventListener("submit", (event) => {
  event.preventDefault();
  const entries = [...new FormData(event.target)]
    .map(([key, value]) => [key, value.trim()])
    .filter(([, value]) => value); // blank fields keep the old value
  profile = { ...profile, ...Object.fromEntries(entries) };
  event.target.reset();
  render();
});
render();
