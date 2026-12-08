export const PASSWORD_MIN = 4;
export const PASSWORD_MAX = 10;
export const ALLOWED_EMAIL_DOMAINS = [
  "duoc.cl",
  "profesor.duoc.cl",
  "gmail.com",
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+$/;

export function normalizeEmail(value) {
  return String(value ?? "")
    .trim()
    .toLowerCase();
}

export function isAllowedEmail(value) {
  const email = normalizeEmail(value);
  if (!email || email.length > 100 || !EMAIL_PATTERN.test(email)) return false;
  const domain = email.slice(email.lastIndexOf("@") + 1);
  return ALLOWED_EMAIL_DOMAINS.includes(domain);
}

export function passwordError(value) {
  const password = String(value ?? "");
  if (password.length < PASSWORD_MIN) {
    return `La contraseña debe tener al menos ${PASSWORD_MIN} caracteres.`;
  }
  if (password.length > PASSWORD_MAX) {
    return `La contraseña no puede superar ${PASSWORD_MAX} caracteres.`;
  }
  return "";
}
