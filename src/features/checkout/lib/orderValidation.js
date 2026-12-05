import { isAllowedEmail } from "../../auth/lib/validation.js";

export const PAYMENT_METHODS = ["card", "transfer", "cash"];
export const PHONE_PATTERN = /^[+()\d\s-]{8,20}$/;

export function validateOrderForm(form, items) {
  if (!items.length) return "Tu carrito está vacío.";

  if (items.some((item) => item.qty < 1 || item.qty > 50)) {
    return "Cada producto debe tener entre 1 y 50 unidades.";
  }

  const name = String(form.name ?? "").trim();
  const phone = String(form.phone ?? "").trim();
  const email = String(form.email ?? "").trim();
  const address = String(form.address ?? "").trim();
  const commune = String(form.commune ?? "").trim();

  if (!name || !phone || !email || !address || !commune) {
    return "Completa todos los datos de entrega.";
  }
  if (name.length > 100) {
    return "El nombre no puede superar los 100 caracteres.";
  }
  if (!PHONE_PATTERN.test(phone)) {
    return "Ingresa un teléfono válido de 8 a 20 caracteres.";
  }
  if (!isAllowedEmail(email)) {
    return "Ingresa un correo @duoc.cl, @profesor.duoc.cl o @gmail.com.";
  }
  if (address.length > 300) {
    return "La dirección no puede superar los 300 caracteres.";
  }
  if (!PAYMENT_METHODS.includes(form.paymentMethod)) {
    return "Selecciona un método de pago válido.";
  }
  return "";
}
