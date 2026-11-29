// allSettled: a report for every promise
Promise.allSettled([Promise.resolve("A"), Promise.reject(new Error("B failed"))]).then((results) => {
  for (const r of results) {
    console.log(r.status, r.status === "fulfilled" ? r.value : r.reason.message);
  }
});

// Expected output:
//   fulfilled A
//   rejected B failed
