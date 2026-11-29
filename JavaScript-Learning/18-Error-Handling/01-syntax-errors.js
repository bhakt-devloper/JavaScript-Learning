// Syntax errors stop a whole file from running, so we parse strings to demonstrate
try { new Function("const = 5;"); } catch (e) { console.log(e.name); } // => SyntaxError
try { new Function("if (true {"); } catch (e) { console.log(e instanceof SyntaxError); } // => true
// Fix them by reading the line number in the editor or terminal
