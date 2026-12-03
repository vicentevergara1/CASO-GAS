import { test, afterEach } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const baseURL = "https://servidor-ejemplo.invalid";
const apiSource = readFileSync(new URL("../src/services/api.js", import.meta.url), "utf8")
  .replace("import.meta.env.VITE_API_BASE_URL", JSON.stringify(baseURL));
const apiURL = "data:text/javascript;base64," + Buffer.from(apiSource).toString("base64");
const api = await import(apiURL);

async function importService(path) {
  const source = readFileSync(new URL(path, import.meta.url), "utf8")
    .replace('from "./api.js"', `from "${apiURL}"`);
  return import("data:text/javascript;base64," + Buffer.from(source).toString("base64"));
}

const products = await importService("../src/services/productService.js");
const categories = await importService("../src/services/categoryService.js");
const originalFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = originalFetch;
  api.clearAccessToken();
});

function ok(data) {
  return {
    status: 200,
    ok: true,
    headers: { get: () => "application/json" },
    json: async () => data,
  };
}

test("el catálogo y las categorías envían JWT cuando el backend requiere acceso", async () => {
  api.setAccessToken("jwt-prueba");
  const requests = [];
  globalThis.fetch = async (url, options) => {
    requests.push({ url, options });
    return ok([]);
  };
  await products.getProducts();
  await categories.getCategories();
  await products.getProductById("abc");
  assert.equal(requests.length, 3);
  assert.ok(requests.every((request) => request.options.headers.Authorization === "Bearer jwt-prueba"));
  assert.deepEqual(requests.map((request) => request.url), [
    `${baseURL}/api/v1/products`,
    `${baseURL}/api/v1/categories`,
    `${baseURL}/api/v1/products/abc`,
  ]);
});

test("la política de vistas separa navegación de la interfaz", async () => {
  const { canNavigateTo, initialViewForRole } = await import("../src/utils/storeNavigation.js");
  assert.equal(initialViewForRole("REPARTIDOR"), "driver");
  assert.equal(initialViewForRole("OPERADORA"), "dispatch");
  assert.equal(initialViewForRole("VENDEDOR"), "products");
  assert.equal(initialViewForRole("CLIENTE"), "store");
  assert.equal(canNavigateTo("CLIENTE", "users"), false);
  assert.equal(canNavigateTo("CLIENTE", "my-orders"), true);
  assert.equal(canNavigateTo("VENDEDOR", "orders"), true);
  assert.equal(canNavigateTo("VENDEDOR", "admin"), false);
  assert.equal(canNavigateTo("OPERADORA", "driver"), false);
  assert.equal(canNavigateTo("OPERADORA", "dispatch"), true);
  assert.equal(canNavigateTo("REPARTIDOR", "driver"), true);
  assert.equal(canNavigateTo("ADMIN", "users"), true);
  assert.equal(canNavigateTo("ADMIN", "dispatch"), true);
  assert.equal(canNavigateTo("ADMIN", "my-orders"), false);
});
