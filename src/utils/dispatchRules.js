export function canProgressDelivery(current, next, paymentConfirmed = false) {
  const valid = (current === "ASIGNADO" && next === "EN_CAMINO") ||
    (current === "EN_CAMINO" && next === "ENTREGADO");
  return valid && (next !== "ENTREGADO" || paymentConfirmed === true);
}
export function canSeeDispatch(role, owner, driver, userEmail) {
  return role === "ADMIN" || role === "OPERADORA" ||
    (role === "REPARTIDOR" && driver?.toLowerCase() === userEmail?.toLowerCase()) ||
    (role === "CLIENTE" && owner?.toLowerCase() === userEmail?.toLowerCase());
}
