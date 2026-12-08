import { apiRequest } from "./api.js";

const baseUrl = (import.meta.env.VITE_DISPATCH_API_BASE_URL || "http://localhost:8081").replace(/\/+$/, "");

function request(path, options) {
  return apiRequest(path, {
    ...options,
    baseUrl,
    credentials: "omit",
    connectionError: "El servicio de repartos no responde. Comprueba tu conexión e inténtalo de nuevo.",
  });
}

export const getDeliveries = () => request("/api/v1/deliveries");
export const getMyDeliveries = () => request("/api/v1/deliveries/mine");
export const getTracking = (orderId) => request(`/api/v1/deliveries/order/${encodeURIComponent(orderId)}`);
export const assignDelivery = (payload) => request("/api/v1/deliveries/assign", { method: "POST", body: payload });
export const setDeliveryStatus = (id, payload) => request(`/api/v1/deliveries/${encodeURIComponent(id)}/status`, { method: "PATCH", body: payload });
export const setDriverLocation = (id, payload) => request(`/api/v1/deliveries/${encodeURIComponent(id)}/location`, { method: "PATCH", body: payload });
