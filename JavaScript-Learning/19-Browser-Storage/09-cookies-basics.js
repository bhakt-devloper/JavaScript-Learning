// Cookies: small values sent with requests
document.cookie = "lessonUser=asha; max-age=3600; path=/; SameSite=Lax";
const cookies = Object.fromEntries(
  document.cookie.split("; ").filter(Boolean).map((pair) => pair.split("="))
);
console.log(cookies.lessonUser ?? "Cookies need http://, so use a local server.");
document.cookie = "lessonUser=; max-age=0; path=/"; // delete
// HttpOnly (set by a server) hides a cookie from JavaScript; Secure means HTTPS only
