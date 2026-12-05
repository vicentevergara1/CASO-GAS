import { readProducts, saveProducts } from "../../data/products.js";
import { normalizeOrder } from "./orderMapper.js";

export const ORDERS_STORAGE_KEY = "gas-el-volcan-orders-v2";

function localStore() {
  try {
    return globalThis.localStorage;
  } catch {
    return null;
  }
}

function stockOf(product) {
  const stock = Number(product.stock);
  return Number.isFinite(stock) && stock >= 0 ? stock : 100;
}

function readOrders(storage = localStore()) {
  try {
    const saved = storage?.getItem(ORDERS_STORAGE_KEY);
    if (!saved) return [];
    const orders = JSON.parse(saved);
    return Array.isArray(orders) ? orders : [];
  } catch {
    return [];
  }
}

function saveOrders(orders, storage = localStore()) {
  if (!storage) return false;
  try {
    storage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    return true;
  } catch {
    return false;
  }
}

export async function placeOrder(
  payload,
  { storage = localStore(), products = readProducts(storage) } = {},
) {
  if (!Array.isArray(payload?.items) || payload.items.length === 0) {
    throw new Error("El carrito está vacío.");
  }

  const quantities = new Map();
  for (const item of payload.items) {
    const qty = Number(item?.qty);
    if (!item?.id || !Number.isSafeInteger(qty) || qty < 1 || qty > 50) {
      throw new Error("Cada producto debe tener una cantidad entre 1 y 50.");
    }
    quantities.set(item.id, (quantities.get(item.id) || 0) + qty);
  }

  const lines = [];
  for (const [id, quantity] of quantities) {
    const product = products.find((item) => item.id === id);
    if (!product) {
      throw new Error("Uno de los productos ya no está disponible.");
    }
    const stock = stockOf(product);
    if (quantity > stock) {
      throw new Error(
        `Stock insuficiente para ${product.name}. Disponible: ${stock}.`,
      );
    }
    lines.push({
      productId: product.id,
      productName: product.name,
      unitPrice: Number(product.price),
      quantity,
    });
  }

  const updatedProducts = products.map((product) =>
    quantities.has(product.id)
      ? {
          ...product,
          stock: stockOf(product) - quantities.get(product.id),
        }
      : product,
  );
  if (!saveProducts(updatedProducts, storage)) {
    throw new Error("No se pudo guardar el stock del pedido.");
  }

  const orders = readOrders(storage);
  const nextId =
    orders.reduce((max, order) => Math.max(max, Number(order.id) || 0), 0) + 1;
  const order = normalizeOrder({
    id: nextId,
    customerName: payload.name,
    email: payload.email,
    address: payload.address,
    commune: payload.commune,
    phone: payload.phone,
    paymentMethod: payload.paymentMethod,
    status: "PENDIENTE",
    total: lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0),
    createdAt: new Date().toISOString(),
    items: lines,
  });

  if (!saveOrders([...orders, order], storage)) {
    throw new Error("No se pudo guardar el pedido.");
  }

  return order;
}

export async function listMyOrders({ storage = localStore() } = {}) {
  return readOrders(storage)
    .map(normalizeOrder)
    .sort((a, b) => b.id - a.id);
}
