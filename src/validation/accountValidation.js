export function validateAccountForm({ mode, name = "", email = "", password = "" }) {
  const cleanName = name.trim();
  const cleanEmail = email.trim();
  if (mode === "register" && cleanName.length < 2) return "Ingresa tu nombre completo.";
  if (mode === "register" && cleanName.length > 50) return "El nombre no debe superar 50 caracteres.";
  if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) return "Ingresa un correo electrónico válido.";
  if (cleanEmail.length > 100) return "El correo no debe superar 100 caracteres.";
  if (!password) return "Ingresa tu contraseña.";
  if (mode === "register" && (password.length < 8 || password.length > 72)) {
    return "La contraseña para crear la cuenta debe tener entre 8 y 72 caracteres.";
  }
  return "";
}
