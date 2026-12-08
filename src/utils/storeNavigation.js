export function initialViewForRole(role) {
  if (role === "OPERADORA") return "dispatch";
  if (role === "REPARTIDOR") return "driver";
  if (role === "VENDEDOR") return "products";
  return "store";
}

export function canNavigateTo(role, view) {
  if (role === "VENDEDOR") return ["products", "orders"].includes(view);
  if (role === "OPERADORA") return view === "dispatch";
  if (role === "REPARTIDOR") return view === "driver";

  if (["admin", "users", "dispatch", "orders"].includes(view)) {
    return role === "ADMIN";
  }
  if (view === "my-orders") return role === "CLIENTE";
  if (view === "driver") return false;

  return view === "store" && (role === "CLIENTE" || role === "ADMIN");
}
