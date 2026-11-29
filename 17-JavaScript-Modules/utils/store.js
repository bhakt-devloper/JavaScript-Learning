// Shared state: a module runs once, and every importer sees the same binding
export let count = 0;
export const increment = () => { count += 1; };
