export function formatCurrency(amount) {
  if (typeof amount === "string") return amount;
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function formatDate(date) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
