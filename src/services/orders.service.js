import { env } from "../config/env.js";
import * as real from "./adapters/orders.real.js";
import * as mock from "./adapters/orders.mock.js";

const adapter = env.mode === "real" ? real : mock;

export const ordersMode = env.mode;

export function placeOrder(payload, options) {
  return adapter.placeOrder(payload, options);
}

export function listMyOrders(options) {
  return adapter.listMyOrders(options);
}
