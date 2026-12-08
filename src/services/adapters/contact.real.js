import { request } from "../api.js";
import {
  normalizeContactMessage,
  normalizeContactPage,
} from "./contactMapper.js";

export async function sendContact(payload, { signal } = {}) {
  const data = await request("/contact", {
    method: "POST",
    body: {
      name: String(payload?.name ?? "").trim(),
      email: String(payload?.email ?? "")
        .trim()
        .toLowerCase(),
      comment: String(payload?.comment ?? "").trim(),
    },
    signal,
  });
  return normalizeContactMessage(data);
}

export async function listContactMessages({
  page = 0,
  size = 20,
  signal,
} = {}) {
  const data = await request(
    `/admin/contact?page=${encodeURIComponent(page)}&size=${encodeURIComponent(size)}`,
    { signal },
  );
  return normalizeContactPage(data);
}
