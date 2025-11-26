export function isRequired(value) {
  return value != null && String(value).trim() !== "";
}

export function isPositiveNumber(value) {
  const n = Number(value);
  return !Number.isNaN(n) && n > 0;
}
