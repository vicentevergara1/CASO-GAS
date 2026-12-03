import { test } from "node:test";
import assert from "node:assert/strict";
import { canProgressDelivery, canSeeDispatch } from "../src/utils/dispatchRules.js";

test("pedido asignado puede iniciar camino", () => assert.equal(canProgressDelivery("ASIGNADO", "EN_CAMINO"), true));
test("pedido asignado no puede declararse entregado directamente", () => assert.equal(canProgressDelivery("ASIGNADO", "ENTREGADO", true), false));
test("entrega requiere confirmación del pago", () => assert.equal(canProgressDelivery("EN_CAMINO", "ENTREGADO", false), false));
test("entrega con pago confirmado permite cerrar", () => assert.equal(canProgressDelivery("EN_CAMINO", "ENTREGADO", true), true));
test("pedido entregado no puede retroceder", () => assert.equal(canProgressDelivery("ENTREGADO", "EN_CAMINO", true), false));
test("repartidor solo ve sus pedidos", () => {
  assert.equal(canSeeDispatch("REPARTIDOR", "cliente@test.cl", "uno@test.cl", "dos@test.cl"), false);
  assert.equal(canSeeDispatch("REPARTIDOR", "cliente@test.cl", "uno@test.cl", "UNO@test.cl"), true);
});
test("cliente solo ve sus pedidos", () => {
  assert.equal(canSeeDispatch("CLIENTE", "cliente@test.cl", "otro@test.cl", "otro@test.cl"), false);
  assert.equal(canSeeDispatch("CLIENTE", "cliente@test.cl", "otro@test.cl", "CLIENTE@test.cl"), true);
});
test("operadora puede supervisar los pedidos", () => assert.equal(canSeeDispatch("OPERADORA", null, null, "x"), true));
