/**
 * Utility to format pricing in Indian Rupee format (INR).
 * Example: 74999 -> ₹74,999
 */
export const formatPrice = (price) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
};
