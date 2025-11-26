export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function sumBy(arr, fn) {
  return arr.reduce((sum, item) => sum + fn(item), 0);
}
