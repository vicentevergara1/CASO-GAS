import { readProducts } from "../../data/products.js";
import { normalizeProduct } from "./productMapper.js";

function withMockStock(product) {
  return normalizeProduct({
    ...product,
    stock: Number.isFinite(Number(product.stock)) ? product.stock : 100,
  });
}

export async function listProducts() {
  return readProducts().map(withMockStock);
}

export async function getProduct(id) {
  const product = readProducts().find((entry) => entry.id === id);
  return product ? withMockStock(product) : null;
}
