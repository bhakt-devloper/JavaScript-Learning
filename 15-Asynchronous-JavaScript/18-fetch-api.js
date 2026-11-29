// fetch resolves for ANY HTTP response, so check response.ok
async function getUser(id) {
  const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json(); // also a promise
}
getUser(1)
  .then((user) => console.log(user.name))
  .catch((error) => console.log("Could not load user:", error.message));
