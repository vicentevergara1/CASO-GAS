export const MAX_ITEMS_PER_PRODUCT = 50;

export function availableQuantity(product) {
  if (!product || product.stock == null) return MAX_ITEMS_PER_PRODUCT;
  const stock = Number(product.stock);
  if (!Number.isFinite(stock)) return 0;
  return Math.min(MAX_ITEMS_PER_PRODUCT, Math.max(0, Math.floor(stock)));
}

export function permittedQuantity(requested, product) {
  const amount = Number(requested);
  if (!Number.isFinite(amount) || amount <= 0) return 0;
  return Math.min(availableQuantity(product), Math.floor(amount));
}
