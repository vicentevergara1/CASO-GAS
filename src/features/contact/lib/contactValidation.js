import { isAllowedEmail } from "../../auth/lib/validation.js";

export const CONTACT_FIELD_IDS = {
  name: "contact-name",
  email: "contact-email",
  comment: "contact-comment",
};

export function validateContactForm(form) {
  const errors = {};
  const name = String(form?.name ?? "").trim();
  const email = String(form?.email ?? "").trim();
  const comment = String(form?.comment ?? "").trim();

  if (!name) errors.name = "Ingresa tu nombre.";
  else if (name.length > 100) {
    errors.name = "El nombre no puede superar los 100 caracteres.";
  }

  if (!email) errors.email = "Ingresa tu correo electrónico.";
  else if (!isAllowedEmail(email)) {
    errors.email =
      "Ingresa un correo @duoc.cl, @profesor.duoc.cl o @gmail.com.";
  }

  if (!comment) errors.comment = "Escribe tu consulta.";
  else if (comment.length > 500) {
    errors.comment = "La consulta no puede superar los 500 caracteres.";
  }

  errors._form =
    errors.name || errors.email || errors.comment
      ? "Revisa los campos marcados antes de enviar."
      : "";
  return errors;
}
