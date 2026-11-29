// Methods: GET read, POST create, PUT replace, PATCH update, DELETE remove
// Status: 2xx success, 3xx redirect, 4xx client error, 5xx server error
async function createPost() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: "Learning", userId: 1 }),
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  console.log(response.status, await response.json()); // test API: nothing is really saved
}
createPost().catch((e) => console.log("Request failed:", e.message));
