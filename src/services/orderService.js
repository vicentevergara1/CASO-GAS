import { apiRequest } from "./api.js";

export async function createOrder(payload) {
  return apiRequest("/api/v1/orders", { method: "POST", body: payload });
}

export async function getAllOrders() {
  return apiRequest("/api/v1/orders");
}

export async function getMyOrders() {
  return apiRequest("/api/v1/orders/mine");
}

export async function getOrderById(id) {
  return apiRequest(`/api/v1/orders/${encodeURIComponent(id)}`);
}
