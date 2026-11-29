// submit: listen on the form, so Enter works too
sandbox.innerHTML = "<form><input name='email' type='email' required aria-label='Email'><button>Subscribe</button></form>";
sandbox.querySelector("form").addEventListener("submit", (e) => {
  e.preventDefault(); // stop the page reload
  const data = Object.fromEntries(new FormData(e.target));
  console.log(JSON.stringify(data));
});
