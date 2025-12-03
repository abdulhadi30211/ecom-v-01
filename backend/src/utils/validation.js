export function isValidEmail(email) {
  if (typeof email !== "string") return false;
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email.toLowerCase());
}

export function isNonEmptyString(str) {
  return typeof str === "string" && str.trim().length > 0;
}

export function isPositiveNumber(n) {
  return typeof n === "number" && n > 0;
}

export function isNonNegativeInteger(n) {
  return Number.isInteger(n) && n >= 0;
}
