import { availableQuantity } from "../utils/stock.js";

export const CART_STORAGE_KEY = "gas-el-volcan-cart-v2";

function localStore() {
  try {
    return globalThis.localStorage;
  } catch {
    return null;
  }
}

export function readCart(products, storage = localStore()) {
  try {
    const saved = storage?.getItem(CART_STORAGE_KEY);
    if (!saved) return [];
    const entries = JSON.parse(saved);
    if (!Array.isArray(entries)) return [];
    const quantities = new Map();
    for (const item of entries) {
      if (item && typeof item.id === "string" && Number.isSafeInteger(item.qty) && item.qty > 0) {
        const product = products.find((candidate) => candidate.id === item.id);
        if (!product) continue;
        const limit = availableQuantity(product);
        if (limit < 1) continue;
        quantities.set(item.id, Math.min(limit, (quantities.get(item.id) || 0) + item.qty));
      }
    }
    return [...quantities].map(([id, qty]) => ({ id, qty }));
  } catch {
    return [];
  }
}

export function saveCart(cart, storage = localStore()) {
  try {
    storage?.setItem(CART_STORAGE_KEY, JSON.stringify(cart.map(({ id, qty }) => ({ id, qty }))));
    return Boolean(storage);
  } catch {
    return false;
  }
}
