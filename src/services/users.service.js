import { env } from "../config/env.js";
import * as real from "./adapters/users.real.js";
import * as mock from "./adapters/users.mock.js";

const adapter = env.mode === "real" ? real : mock;

export const usersMode = env.mode;

export function listUsers(options) {
  return adapter.listUsers(options);
}
