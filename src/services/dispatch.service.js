import { env } from "../config/env.js";
import { request } from "./api.js";

function dispatch(path, options) {
  return request(`${env.dispatchUrl}/api/v1/deliveries${path}`, {
    ...options,
    credentials: "omit",
  });
}

export const getDeliveries = (options) => dispatch("", options);
export const getMyDeliveries = (options) => dispatch("/mine", options);
export const getTracking = (orderId, { signal } = {}) =>
  dispatch(`/order/${encodeURIComponent(orderId)}`, { signal });
export const assignDelivery = (body) =>
  dispatch("/assign", { method: "POST", body });
export const setDeliveryStatus = (id, body) =>
  dispatch(`/${encodeURIComponent(id)}/status`, { method: "PATCH", body });
export const setDriverLocation = (id, body) =>
  dispatch(`/${encodeURIComponent(id)}/location`, { method: "PATCH", body });
