import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { CART_STORAGE_KEY, readCart, saveCart } from "../src/data/cartStorage.js";

const source = (file) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
const storage = () => {
  const values = new Map();
  return {
    getItem: (key) => values.has(key) ? values.get(key) : null,
    setItem: (key, value) => values.set(key, value),
  };
};

test("main.jsx inicia React sin concentrar el carrito, API o formularios", () => {
  const main = source("src/main.jsx");
  assert.match(main, /createRoot\(/);
  assert.match(main, /import App from/);
  assert.doesNotMatch(main, /apiRequest|fetch\(|saveCart|readCart|useState|@Valid/);
});

test("el catálogo se consulta desde servicios HTTP y no desde datos locales", () => {
  const catalog = source("src/hooks/useCatalog.js");
  const productService = source("src/services/productService.js");
  const categoryService = source("src/services/categoryService.js");
  assert.match(catalog, /getProducts\(\)/);
  assert.match(catalog, /getCategories\(\)/);
  assert.match(productService, /apiRequest\("\/api\/v1\/products"/);
  assert.match(categoryService, /apiRequest\("\/api\/v1\/categories"/);
  assert.doesNotMatch(catalog, /legacyProducts|PRODUCTS_STORAGE_KEY/);
});

test("productos y pedidos conservan sus métodos y endpoints", () => {
  const products = source("src/services/productService.js");
  const orders = source("src/services/orderService.js");
  for (const method of ["POST", "PUT", "DELETE"]) assert.match(products, new RegExp(`method: "${method}"`));
  assert.match(products, /\/api\/v1\/products/);
  assert.match(orders, /\/api\/v1\/orders/);
});

test("el almacenamiento del carrito recupera solo productos válidos", () => {
  const s = storage();
  const products = [{ id: "p1", name: "Prueba" }];
  assert.equal(saveCart([{ id: "p1", qty: 3 }, { id: "otro", qty: 2 }], s), true);
  assert.deepEqual(readCart(products, s), [{ id: "p1", qty: 3 }]);
  assert.match(s.getItem(CART_STORAGE_KEY), /"qty":3/);
});

test("el carrito limita cantidades, evita duplicados y descarta datos corruptos", () => {
  const s = storage();
  const products = [{ id: "p1" }];
  s.setItem(CART_STORAGE_KEY, JSON.stringify([{ id: "p1", qty: 40 }, { id: "p1", qty: 20 }, { id: "p1", qty: -2 }, { id: "faltante", qty: 4 }]));
  assert.deepEqual(readCart(products, s), [{ id: "p1", qty: 50 }]);
  s.setItem(CART_STORAGE_KEY, "no-json");
  assert.deepEqual(readCart(products, s), []);
});

test("el catálogo antiguo queda reservado para pruebas", () => {
  assert.ok(existsSync(new URL("../src/tests/fixtures/legacyProducts.js", import.meta.url)));
  assert.ok(!existsSync(new URL("../src/data/products.js", import.meta.url)));
  assert.match(source("src/tests/components.spec.jsx"), /fixtures\/legacyProducts\.js/);
});

test("Forma C 0.2: sin sesión solo se muestran inicio de sesión y registro", () => {
  const app = source("src/pages/StoreApp.jsx");
  const gate = source("src/components/AccessGate.jsx");
  const env = source(".env.production");
  assert.match(app, /useCatalog\(restoreCart,\s*Boolean\(user\)\)/);
  assert.match(app, /if\s*\(!user\)\s*return\s*<AccessGate\b/);
  assert.ok(app.indexOf("<AccessGate") < app.indexOf("<StoreContent"), "la puerta de acceso debe evaluarse antes del contenido");
  assert.match(gate, /<Login\b/);
  assert.doesNotMatch(gate, /ProductCatalog|StoreContent|products/);
  assert.doesNotMatch(env, /VITE_REQUIRE_LOGIN/);
});
