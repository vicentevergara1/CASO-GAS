import { apiRequest } from "./api.js";

export async function getCategories() {
  return apiRequest("/api/v1/categories", { auth: false });
}
