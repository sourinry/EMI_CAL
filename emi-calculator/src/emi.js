/** Limits used for validation. Adjust to suit your product. */
export const LIMITS = {
  amount: { min: 1000, max: 100000000 }, // ₹1,000 to ₹10 crore
  rate: { min: 0, max: 40 }, // % per year
  tenureMonths: { min: 1, max: 360 }, // up to 30 years
};

/**
 * EMI = P * r * (1+r)^n / ((1+r)^n - 1)
 * P = principal, r = monthly rate, n = number of months.
 */
export function calculateEmi(principal, annualRatePct, months) {
  const r = annualRatePct / 12 / 100;
  const emi =
    r === 0
      ? principal / months
      : (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
  const totalPayment = emi * months;
  return { emi, totalPayment, totalInterest: totalPayment - principal };
}

/** Returns an error message, or "" when the value is valid. */
export function validateField(name, raw) {
  const text = String(raw).trim();
  if (text === "") return "Enter a value.";
  const value = Number(text);
  if (!Number.isFinite(value)) return "Enter a number.";
  const { min, max } = LIMITS[name];
  if (value < min || value > max) return `Enter a value between ${min} and ${max}.`;
  if (name === "tenureMonths" && !Number.isInteger(value)) return "Enter a whole number of months.";
  return "";
}
