export const PRODUCT_CATEGORIES = [
  "Cilindros",
  "Mangueras",
  "Reguladores",
  "Accesorios",
];

export function validateProductForm(form, { requireCode = false } = {}) {
  const errors = {};
  const code = String(form.code ?? "").trim();
  const name = String(form.name ?? "").trim();
  const description = String(form.description ?? "").trim();
  const image = String(form.image ?? "").trim();
  const category = String(form.category ?? "");
  const price = Number(form.price);
  const stock = Number(form.stock);
  const criticalStock = Number(form.criticalStock ?? 0);
  if ((requireCode || code) && (code.length < 3 || code.length > 50)) {
    errors.code = "El código debe tener entre 3 y 50 caracteres.";
  }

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
  } else if (!Number.isFinite(price) || price < 0) {
    errors.price = "El precio debe ser mayor o igual a cero.";
  } else if (
    price > 9999999999.99 ||
    !/^\d+(\.\d{1,2})?$/.test(String(form.price).trim())
  ) {
    errors.price = "Ingresa un precio con hasta dos decimales.";
  }

  if (String(form.stock ?? "").trim() === "") {
    errors.stock = "Ingresa el stock disponible.";
  } else if (!Number.isInteger(stock) || stock < 0 || stock > 2147483647) {
    errors.stock = "El stock debe ser un entero mayor o igual a cero.";
  }

  if (
    !Number.isInteger(criticalStock) ||
    criticalStock < 0 ||
    criticalStock > 2147483647
  ) {
    errors.criticalStock =
      "Ingresa un stock crítico entero mayor o igual a cero.";
  }
  if (description.length > 500) {
    errors.description = "La descripción no puede superar 500 caracteres.";
  }

  if (
    requireCode &&
    image &&
    !/^[A-Za-z0-9._-]{1,100}\.(png|jpe?g|webp|avif)$/i.test(image)
  ) {
    errors.image = "Elige una imagen del catálogo.";
  }

  return errors;
}

export function hasErrors(errors) {
  return Object.keys(errors).length > 0;
}
