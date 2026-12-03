import { getAccessToken, refreshAccessToken, ApiError } from "./api.js";

const BASE = (import.meta.env.VITE_DISPATCH_API_BASE_URL || "http://localhost:8081").replace(/\/+$/, "");

async function request(path, options = {}, retry = true) {
  const headers = { Accept: "application/json" };
  if (options.body !== undefined) headers["Content-Type"] = "application/json";
  const token = getAccessToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  let response;
  try {
    response = await fetch(`${BASE}${path}`, {
      method: options.method || "GET",
      headers,
      credentials: "include",
      ...(options.body !== undefined ? { body: JSON.stringify(options.body) } : {}),
    });
  } catch {
    throw new ApiError("El servicio de repartos no está disponible. Revisa HTTPS, Docker o Caddy.");
  }
  if (response.status === 401 && retry && await refreshAccessToken()) return request(path, options, false);
  const payload = response.status === 204 ? null : await response.json().catch(() => null);
  if (!response.ok) throw new ApiError(payload?.error || `Error de despacho (${response.status})`, response.status);
  return payload;
}
export const getDeliveries = () => request("/api/v1/deliveries");
export const getMyDeliveries = () => request("/api/v1/deliveries/mine");
export const getTracking = (orderId) => request(`/api/v1/deliveries/order/${encodeURIComponent(orderId)}`);
export const assignDelivery = (payload) => request("/api/v1/deliveries/assign", { method: "POST", body: payload });
export const setDeliveryStatus = (id, payload) => request(`/api/v1/deliveries/${encodeURIComponent(id)}/status`, { method: "PATCH", body: payload });
export const setDriverLocation = (id, payload) => request(`/api/v1/deliveries/${encodeURIComponent(id)}/location`, { method: "PATCH", body: payload });
