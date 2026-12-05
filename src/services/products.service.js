import { env } from "../config/env.js";
import * as real from "./adapters/real.js";
import * as mock from "./adapters/mock.js";

const adapter = env.mode === "real" ? real : mock;

export const productsMode = env.mode;

export function listProducts(options) {
  return adapter.listProducts(options);
}

export function getProduct(id, options) {
  return adapter.getProduct(id, options);
}

export function createProduct(fields, options) {
  return adapter.createProduct(fields, options);
}

export function updateProduct(id, fields, options) {
  return adapter.updateProduct(id, fields, options);
}

export function deleteProduct(id, options) {
  return adapter.deleteProduct(id, options);
}
