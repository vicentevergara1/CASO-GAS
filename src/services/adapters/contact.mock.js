import {
  normalizeContactMessage,
  normalizeContactPage,
} from "./contactMapper.js";

export const CONTACT_STORAGE_KEY = "gas-el-volcan-contact-v2";

let fallbackMessages = [];

function localStore() {
  try {
    return globalThis.localStorage;
  } catch {
    return null;
  }
}

function readMessages(storage = localStore()) {
  try {
    const saved = storage?.getItem(CONTACT_STORAGE_KEY);
    if (!saved) return [...fallbackMessages];
    const messages = JSON.parse(saved);
    return Array.isArray(messages) ? messages : [];
  } catch {
    return [...fallbackMessages];
  }
}

function saveMessages(messages, storage = localStore()) {
  fallbackMessages = messages;
  try {
    storage?.setItem(CONTACT_STORAGE_KEY, JSON.stringify(messages));
  } catch {
    // En modo mock el formulario sigue funcionando en memoria.
  }
}

export async function sendContact(payload) {
  const messages = readMessages();
  const nextId =
    messages.reduce(
      (max, message) => Math.max(max, Number(message.id) || 0),
      0,
    ) + 1;
  const message = normalizeContactMessage({
    id: nextId,
    name: String(payload?.name ?? "").trim(),
    email: String(payload?.email ?? "")
      .trim()
      .toLowerCase(),
    comment: String(payload?.comment ?? "").trim(),
    createdAt: new Date().toISOString(),
    status: "NUEVO",
  });
  saveMessages([...messages, message]);
  return message;
}

export async function listContactMessages({ page = 0, size = 20 } = {}) {
  const sorted = readMessages()
    .map(normalizeContactMessage)
    .sort((a, b) => {
      const byDate =
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      return byDate || b.id - a.id;
    });
  const safePage = Math.max(0, Number(page) || 0);
  const safeSize = Math.max(1, Number(size) || 20);
  return normalizeContactPage({
    content: sorted.slice(safePage * safeSize, (safePage + 1) * safeSize),
    number: safePage,
    size: safeSize,
    totalElements: sorted.length,
    totalPages: Math.ceil(sorted.length / safeSize),
  });
}
