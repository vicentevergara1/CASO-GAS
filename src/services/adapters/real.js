import { request } from "../api.js";
import { normalizeProduct } from "./productMapper.js";

export async function listProducts({ signal } = {}) {
  const data = await request("/products", { signal });
  return Array.isArray(data) ? data.map(normalizeProduct) : [];
}

export async function getProduct(id, { signal } = {}) {
  const data = await request(`/products/${encodeURIComponent(id)}`, { signal });
  return normalizeProduct(data);
}

function productPayload(fields) {
  return {
    code: String(fields.code ?? "").trim(),
    criticalStock: Number(fields.criticalStock ?? 0),
    name: String(fields.name ?? "").trim(),
    category: String(fields.category ?? ""),
    price: Number(fields.price),
    stock: Number(fields.stock),
    image: String(fields.image ?? ""),
    description: String(fields.description ?? "").trim(),
    featured: Boolean(fields.featured),
  };
}

export async function createProduct(fields, { signal } = {}) {
  const data = await request("/products", {
    method: "POST",
    body: productPayload(fields),
    signal,
  });
  return normalizeProduct(data);
}

export async function updateProduct(id, fields, { signal } = {}) {
  const data = await request(`/products/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: productPayload(fields),
    signal,
  });
  return normalizeProduct(data);
}

export async function deleteProduct(id, { signal } = {}) {
  await request(`/products/${encodeURIComponent(id)}`, {
    method: "DELETE",
    signal,
  });
}
