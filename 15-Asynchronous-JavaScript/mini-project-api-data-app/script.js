// API data app: loading, success, empty and error states
const URL_USERS = "https://jsonplaceholder.typicode.com/users";
const $ = (s) => document.querySelector(s);
let users = [];

function render() {
  const term = $("#search").value.trim().toLowerCase();
  const matches = users.filter((u) => u.name.toLowerCase().includes(term));
  $("#users").replaceChildren(...matches.map((user) => {
    const li = document.createElement("li");
    li.textContent = `${user.name}, ${user.email}`;
    return li;
  }));
  if (users.length) $("#status").textContent = matches.length ? `${matches.length} users shown` : "No names match. Try another search.";
}

async function loadUsers() {
  $("#load").disabled = true;
  $("#status").textContent = "Loading users...";
  try {
    const response = await fetch(URL_USERS, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error(`Server responded with ${response.status}`);
    users = await response.json();
    $("#load").textContent = "Reload users";
    render();
  } catch (error) {
    users = [];
    render();
    $("#status").textContent = `Could not load users (${error.message}). Check your connection and try again.`;
  } finally {
    $("#load").disabled = false;
  }
}
$("#load").addEventListener("click", loadUsers);
$("#search").addEventListener("input", render);
