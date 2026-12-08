import { env } from "../config/env.js";
import * as real from "./adapters/contact.real.js";
import * as mock from "./adapters/contact.mock.js";

const adapter = env.mode === "real" ? real : mock;

export const contactMode = env.mode;

export function sendContact(payload, options) {
  return adapter.sendContact(payload, options);
}

export function listContactMessages(options) {
  return adapter.listContactMessages(options);
}
