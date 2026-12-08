import { isAllowedEmail } from "../../auth/lib/validation.js";

export const PAYMENT_METHODS = ["card", "transfer", "cash"];
export const PHONE_PATTERN = /^[+()\d\s-]{8,20}$/;

export function validateOrderFields(form, items) {
  const errors = {};
  if (!items.length) {
    errors._form = "Tu carrito está vacío.";
    return errors;
  }

  if (items.some((item) => item.qty < 1 || item.qty > 50)) {
    errors._form = "Cada producto debe tener entre 1 y 50 unidades.";
    return errors;
  }

  const name = String(form.name ?? "").trim();
  const phone = String(form.phone ?? "").trim();
  const email = String(form.email ?? "").trim();
  const address = String(form.address ?? "").trim();
  const commune = String(form.commune ?? "").trim();

  if (!name) errors.name = "Ingresa tu nombre completo.";
  else if (name.length > 100) {
    errors.name = "El nombre no puede superar los 100 caracteres.";
  }

  if (!phone) errors.phone = "Ingresa tu teléfono.";
  else if (!PHONE_PATTERN.test(phone)) {
    errors.phone = "Ingresa un teléfono válido de 8 a 20 caracteres.";
  }

  if (!email) errors.email = "Ingresa tu correo electrónico.";
  else if (!isAllowedEmail(email)) {
    errors.email =
      "Ingresa un correo @duoc.cl, @profesor.duoc.cl o @gmail.com.";
  }

  if (!address) errors.address = "Ingresa tu dirección de entrega.";
  else if (address.length > 300) {
    errors.address = "La dirección no puede superar los 300 caracteres.";
  }

  if (!commune) errors.commune = "Ingresa tu comuna.";

  if (!PAYMENT_METHODS.includes(form.paymentMethod)) {
    errors.paymentMethod = "Selecciona un método de pago válido.";
  }

  if (!name || !phone || !email || !address || !commune) {
    errors._form = "Completa todos los datos de entrega.";
  } else {
    errors._form =
      errors.name ||
      errors.phone ||
      errors.email ||
      errors.address ||
      errors.commune ||
      errors.paymentMethod ||
      "";
  }

  return errors;
}

export function validateOrderForm(form, items) {
  return validateOrderFields(form, items)._form || "";
}
