import { request } from "../api.js";
import { normalizeOrder } from "./orderMapper.js";

export async function placeOrder(payload, { signal } = {}) {
  const order = await request("/orders", {
    method: "POST",
    body: payload,
    signal,
  });
  return normalizeOrder(order);
}

export async function listMyOrders({ signal } = {}) {
  const data = await request("/orders/mine", { signal });
  return Array.isArray(data) ? data.map(normalizeOrder) : [];
}

export async function listOrders({ signal } = {}) {
  const data = await request("/orders", { signal });
  return Array.isArray(data) ? data.map(normalizeOrder) : [];
}
