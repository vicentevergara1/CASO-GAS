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
