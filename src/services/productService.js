import { apiRequest } from "./api.js";

export async function saveProduct(fields, id) {
  const payload = {
    name: String(fields.name || "").trim(),
    category: fields.category,
    price: Number(fields.price),
    stock: Number(fields.stock),
    image: fields.image,
    description: String(fields.description || "").trim(),
    featured: Boolean(fields.featured),
  };
  return id
    ? apiRequest(`/api/v1/products/${encodeURIComponent(id)}`, { method: "PUT", body: payload })
    : apiRequest("/api/v1/products", { method: "POST", body: payload });
}

export async function deleteProduct(id) {
  return apiRequest(`/api/v1/products/${encodeURIComponent(id)}`, { method: "DELETE" });
}

export async function getProducts() {
  return apiRequest("/api/v1/products", { auth: false });
}

export async function getProductById(id) {
  return apiRequest(`/api/v1/products/${encodeURIComponent(id)}`, { auth: false });
}
