// try/catch handles rejected awaits
async function risky(fail) {
  if (fail) throw new Error("Request failed");
  return "ok";
}
async function run() {
  for (const fail of [false, true]) {
    try {
      console.log(await risky(fail));
    } catch (error) {
      console.log("Handled:", error.message);
    } finally {
      console.log("done");
    }
  }
}
run(); // without await, try/catch would miss the rejection

// Expected output:
//   ok
//   done
//   Handled: Request failed
//   done
