export function canProgressDelivery(current, next, paymentConfirmed = false) {
  const valid =
    (current === "ASIGNADO" && next === "EN_CAMINO") ||
    (current === "EN_CAMINO" && next === "ENTREGADO");
  return valid && (next !== "ENTREGADO" || paymentConfirmed === true);
}
