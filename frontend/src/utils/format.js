const money = (digits) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });

const whole = money(0);
const fractional = money(2);

// 85 -> "₹85", 85.5 -> "₹85.50"
export const formatPrice = (n) => (Number.isInteger(n) ? whole.format(n) : fractional.format(n));

// Loose items are priced per unit: "per kg"
export const unitSuffix = (unit) => ({ kg: ' / kg', l: ' / L', m: ' / m' })[unit] ?? '';
