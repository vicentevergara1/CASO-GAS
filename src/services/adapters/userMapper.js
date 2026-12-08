export function normalizeUser(user) {
  return {
    id: Number(user?.id ?? 0),
    name: String(user?.name ?? ""),
    email: String(user?.email ?? ""),
    role: String(user?.role ?? ""),
  };
}
