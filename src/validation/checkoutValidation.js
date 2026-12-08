export function validateCheckoutForm(form) {
  if (!form.name.trim() || !form.phone.trim() || !form.email.trim() || !form.address.trim() || !form.commune.trim()) {
    return "Completa todos los datos de entrega.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    return "Ingresa un correo electrónico válido.";
  }
  if (form.name.trim().length > 100) return "El nombre no debe superar 100 caracteres.";
  if (form.email.trim().length > 100) return "El correo no debe superar 100 caracteres.";
  if (form.address.trim().length > 255) return "La dirección no debe superar 255 caracteres.";
  if (form.commune.trim().length > 100) return "La comuna no debe superar 100 caracteres.";
  const phoneDigits = form.phone.replace(/\D/g, "");
  if (phoneDigits.length < 8 || phoneDigits.length > 12) return "Ingresa un teléfono válido, de 8 a 12 dígitos.";
  return "";
}
