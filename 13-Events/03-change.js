// change: fires after a value is committed (blur, Enter, selection)
sandbox.innerHTML = "<select aria-label='Language'><option>JS</option><option>TS</option></select> <label><input type='checkbox'> Agree</label>";
sandbox.querySelector("select").addEventListener("change", (e) => console.log(e.target.value));
sandbox.querySelector("input").addEventListener("change", (e) => console.log(e.target.checked));
