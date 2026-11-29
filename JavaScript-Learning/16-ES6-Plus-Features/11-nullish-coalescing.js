// Real settings merge: keep false and 0
const saved = { sound: false, retries: 0, theme: null };
const final = {
  sound: saved.sound ?? true,
  retries: saved.retries ?? 3,
  theme: saved.theme ?? "light",
};
console.log(final); // => { sound: false, retries: 0, theme: 'light' }
