// localStorage throws when it is blocked or full. Nothing kept here is worth
// breaking the page for, so failures fall back to defaults.

export function load(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
}

export function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Not saved; carry on.
  }
}
