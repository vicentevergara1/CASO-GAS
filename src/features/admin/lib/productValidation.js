export const PRODUCT_CATEGORIES = [
  "Cilindros",
  "Mangueras",
  "Reguladores",
  "Accesorios",
];

export function validateProductForm(form, { integerPrice = false } = {}) {
  const errors = {};
  const name = String(form.name ?? "").trim();
  const description = String(form.description ?? "").trim();
  const image = String(form.image ?? "").trim();
  const category = String(form.category ?? "");
  const price = Number(form.price);
  const stock = Number(form.stock);

  if (!name) {
    errors.name = "Ingresa el nombre del producto.";
  } else if (name.length > 100) {
    errors.name = "El nombre no puede superar 100 caracteres.";
  }

  if (!PRODUCT_CATEGORIES.includes(category)) {
    errors.category = "Selecciona una categoría válida.";
  }

  if (String(form.price ?? "").trim() === "") {
    errors.price = "Ingresa el precio.";
  } else if (!Number.isFinite(price) || price <= 0) {
    errors.price = "El precio debe ser mayor que cero.";
  } else if (integerPrice && !Number.isInteger(price)) {
    errors.price =
      "El backend actual solo acepta precios enteros. Usa un valor sin decimales.";
  }

  if (String(form.stock ?? "").trim() === "") {
    errors.stock = "Ingresa el stock disponible.";
  } else if (!Number.isInteger(stock) || stock < 0) {
    errors.stock = "El stock debe ser un entero mayor o igual a cero.";
  }

  if (!description) {
    errors.description = "Ingresa una descripción.";
  } else if (description.length > 500) {
    errors.description = "La descripción no puede superar 500 caracteres.";
  }

  if (!image) {
    errors.image = "Selecciona o sube una imagen.";
  }

  return errors;
}

export function hasErrors(errors) {
  return Object.keys(errors).length > 0;
}
