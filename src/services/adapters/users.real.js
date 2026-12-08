import { request } from "../api.js";
import { normalizeUser } from "./userMapper.js";

export async function listUsers({ signal } = {}) {
  const data = await request("/admin/users", { signal });
  return Array.isArray(data) ? data.map(normalizeUser) : [];
}
