import { readProducts } from "../../data/products.js";
import { normalizeProduct } from "./productMapper.js";

export async function listProducts() {
  return readProducts().map(normalizeProduct);
}

export async function getProduct(id) {
  const product = readProducts().find((entry) => entry.id === id);
  return product ? normalizeProduct(product) : null;
}
