import { request } from "../api.js";
import { normalizeUser } from "./userMapper.js";

function fromApi(user) {
  return { ...user, ...normalizeUser(user), enabled: user.enabled !== false };
}

export async function listUsers({ signal } = {}) {
  const data = await request("/admin/users", { signal });
  return Array.isArray(data) ? data.map(fromApi) : [];
}

export async function createAdminUser(body) {
  return fromApi(await request("/admin/users", { method: "POST", body }));
}

export async function updateAdminUser(id, body) {
  return fromApi(
    await request("/admin/users/" + encodeURIComponent(id), {
      method: "PUT",
      body,
    }),
  );
}

export async function changeUserActive(id, enabled) {
  return fromApi(
    await request("/admin/users/" + encodeURIComponent(id) + "/active", {
      method: "PATCH",
      body: { enabled },
    }),
  );
}

export async function listDrivers({ signal } = {}) {
  return request("/staff/drivers", { signal });
}
