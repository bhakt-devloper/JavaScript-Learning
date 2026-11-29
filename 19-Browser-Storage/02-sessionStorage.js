// sessionStorage: same API, separate per tab
sessionStorage.setItem("lesson:draft", "unsaved text");
console.log(sessionStorage.getItem("lesson:draft"));
console.log("Open a new tab: this value is not shared.");
