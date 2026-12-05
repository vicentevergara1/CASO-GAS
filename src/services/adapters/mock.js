import {
  createProduct as createLocalProduct,
  deleteProduct as deleteLocalProduct,
  readProducts,
  saveProducts,
  updateProduct as updateLocalProduct,
} from "../../data/products.js";
import { normalizeProduct } from "./productMapper.js";

function withMockStock(product) {
  return normalizeProduct({
    ...product,
    stock: Number.isFinite(Number(product.stock)) ? product.stock : 100,
  });
}

function persist(next) {
  if (!saveProducts(next)) {
    throw new Error(
      "No se pudo guardar el catálogo local. Revisa el espacio del navegador.",
    );
  }
  return next;
}

export async function listProducts() {
  return readProducts().map(withMockStock);
}

export async function getProduct(id) {
  const product = readProducts().find((entry) => entry.id === id);
  return product ? withMockStock(product) : null;
}

export async function createProduct(fields) {
  const next = persist(createLocalProduct(readProducts(), fields));
  return withMockStock(next[next.length - 1]);
}

export async function updateProduct(id, fields) {
  const next = persist(updateLocalProduct(readProducts(), id, fields));
  return withMockStock(next.find((product) => product.id === id));
}

export async function deleteProduct(id) {
  persist(deleteLocalProduct(readProducts(), id));
}
