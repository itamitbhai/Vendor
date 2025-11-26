export function saveItem(key, value) {
  try {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error("localStorage save error:", err);
  }
}

export function getItem(key, fallback = null) {
  try {
    if (typeof window === "undefined") return fallback;
    const raw = window.localStorage.getItem(key);
    return raw != null ? JSON.parse(raw) : fallback;
  } catch (err) {
    console.error("localStorage read error:", err);
    return fallback;
  }
}

export function removeItem(key) {
  try {
    if (typeof window === "undefined") return;
    window.localStorage.removeItem(key);
  } catch (err) {
    console.error("localStorage remove error:", err);
  }
}

export function hasItem(key) {
  try {
    if (typeof window === "undefined") return false;
    return window.localStorage.getItem(key) !== null;
  } catch {
    return false;
  }
}
