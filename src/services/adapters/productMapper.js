/**
 * Normaliza un producto del backend actual al contrato v2.
 * El backend todavía no envía `code` ni `criticalStock` y usa precio entero.
 *
 * @param {Record<string, unknown>} product
 * @returns {import("../types.js").ProductView}
 */
export function normalizeProduct(product) {
  const id = String(product.id ?? "");
  const category = String(product.category ?? "");
  const price = Number(product.price);
  const stock = Number(product.stock);

  return {
    id,
    code: String(product.code ?? id.toUpperCase()),
    name: String(product.name ?? ""),
    category,
    categoryAnchor: String(product.categoryAnchor ?? slugify(category)),
    price: Number.isFinite(price) ? price : 0,
    stock: Number.isFinite(stock) ? stock : 0,
    criticalStock: Number.isFinite(Number(product.criticalStock))
      ? Number(product.criticalStock)
      : 5,
    image: String(product.image ?? ""),
    description: String(product.description ?? ""),
    featured: Boolean(product.featured),
  };
}

function slugify(value) {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
