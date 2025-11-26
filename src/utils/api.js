const API_BASE = "https://api.example.com"; // placeholder

export async function apiRequest(path, options = {}) {
  const res = await fetch(API_BASE + path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) throw new Error("API error");
  return res.json();
}
