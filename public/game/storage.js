// What this phone remembers between visits.
// Some browsers do not allow saving. Then the game still works, until the page is closed.

const PREFIX = 'cup-cup-bowl.';
const memory = {};

export const storage = {
  get(key) {
    try {
      return JSON.parse(localStorage.getItem(PREFIX + key)) ?? memory[key];
    } catch {
      return memory[key];
    }
  },

  set(key, value) {
    memory[key] = value;
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value));
    } catch {
      // Not allowed or full. The copy in `memory` is enough for now.
    }
  },
};

/** A random code, so that one person counts once. It says nothing about who you are. */
export function playerCode() {
  const saved = storage.get('player');
  if (/^[\w-]{22}$/.test(saved ?? '')) return saved;

  const bytes = crypto.getRandomValues(new Uint8Array(16));
  const code = btoa(String.fromCharCode(...bytes))
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .slice(0, 22);
  storage.set('player', code);
  return code;
}
