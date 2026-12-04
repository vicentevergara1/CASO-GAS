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
