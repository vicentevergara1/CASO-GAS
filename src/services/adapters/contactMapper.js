export function normalizeContactMessage(message) {
  return {
    id: Number(message?.id ?? 0),
    name: String(message?.name ?? ""),
    email: String(message?.email ?? ""),
    comment: String(message?.comment ?? ""),
    createdAt: String(message?.createdAt ?? ""),
    status: String(message?.status ?? "NUEVO"),
  };
}

export function normalizeContactPage(data) {
  const content = Array.isArray(data?.content)
    ? data.content.map(normalizeContactMessage)
    : [];
  return {
    content,
    page: Number(data?.number ?? 0),
    size: Number(data?.size ?? content.length),
    totalElements: Number(data?.totalElements ?? content.length),
    totalPages: Number(data?.totalPages ?? (content.length ? 1 : 0)),
  };
}
