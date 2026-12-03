export function validateProductForm(form, categories = []) {
  const name = String(form.name ?? "").trim();
  const description = String(form.description ?? "").trim();
  if (!name) return "Ingresa el nombre del producto.";
  if (name.length > 100) return "El nombre del producto no debe superar 100 caracteres.";
  if (!form.category || (categories.length && !categories.includes(form.category))) {
    return "Selecciona una categoría válida.";
  }
  if (form.price === "" || form.price === null || !Number.isInteger(Number(form.price)) || Number(form.price) < 1) {
    return "El precio debe ser un número entero mayor que cero.";
  }
  if (form.stock === "" || form.stock === null || !Number.isInteger(Number(form.stock)) || Number(form.stock) < 0) {
    return "El stock debe ser un número entero igual o mayor que cero.";
  }
  if (!form.image) return "Selecciona una imagen del producto.";
  if (!description) return "Ingresa la descripción del producto.";
  if (description.length > 500) return "La descripción no debe superar 500 caracteres.";
  return "";
}
