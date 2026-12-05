/**
 * Normaliza un pedido del backend actual al contrato v2.
 *
 * @param {Record<string, unknown>} order
 * @returns {import("../types.js").OrderView}
 */
export function normalizeOrder(order) {
  const total = Number(order.total);
  const items = Array.isArray(order.items) ? order.items : [];

  return {
    id: Number(order.id),
    customerName: String(order.customerName ?? ""),
    email: String(order.email ?? ""),
    address: String(order.address ?? ""),
    commune: String(order.commune ?? ""),
    phone: String(order.phone ?? ""),
    paymentMethod: String(order.paymentMethod ?? "transfer"),
    status: String(order.status ?? "PENDIENTE"),
    total: Number.isFinite(total) ? total : 0,
    createdAt: String(order.createdAt ?? ""),
    items: items.map((item) => ({
      productId: String(item.productId ?? ""),
      productName: String(item.productName ?? ""),
      unitPrice: Number(item.unitPrice) || 0,
      quantity: Number(item.quantity) || 0,
    })),
  };
}
