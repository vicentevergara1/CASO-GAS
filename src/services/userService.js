import { apiRequest } from "./api.js";
export const getUsers = () => apiRequest("/api/v1/admin/users");
export const getDrivers = () => apiRequest("/api/v1/staff/drivers");
export const addUser = (payload) => apiRequest("/api/v1/admin/users", { method: "POST", body: payload });
export const editUser = (id, payload) => apiRequest(`/api/v1/admin/users/${encodeURIComponent(id)}`, { method: "PUT", body: payload });
export const disableUser = (id) => apiRequest(`/api/v1/admin/users/${encodeURIComponent(id)}/deactivate`, { method: "PATCH" });
