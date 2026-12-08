import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { validateCheckoutForm } from "../src/validation/checkoutValidation.js";

const sample = {
  name: "Cliente prueba", phone: "+56 9 1111 2222", email: "cliente@example.com",
  address: "Calle 123", commune: "Santiago",
};

test("checkout valida todos los campos obligatorios", () => {
  for (const name of Object.keys(sample)) {
    assert.equal(validateCheckoutForm({ ...sample, [name]: "  " }), "Completa todos los datos de entrega.");
  }
});

test("checkout valida correos y límites definidos para el formulario", () => {
  assert.equal(validateCheckoutForm({ ...sample, email: "invalido" }), "Ingresa un correo electrónico válido.");
  assert.match(validateCheckoutForm({ ...sample, name: "a".repeat(101) }), /100 caracteres/);
  assert.match(validateCheckoutForm({ ...sample, email: "a".repeat(95) + "@x.com" }), /100 caracteres/);
  assert.match(validateCheckoutForm({ ...sample, address: "a".repeat(256) }), /255 caracteres/);
  assert.equal(validateCheckoutForm(sample), "");
});

const source = readFileSync(new URL("../src/services/api.js", import.meta.url), "utf8");
const originalFetch = globalThis.fetch;
const baseURL = "https://servidor-prueba.invalid";
const transformed = source.replace("import.meta.env.VITE_API_BASE_URL", JSON.stringify(baseURL));
const moduleUrl = "data:text/javascript;base64," + Buffer.from(transformed).toString("base64");
const api = await import(moduleUrl);
const response = (status, json = null) => ({
  status, ok: status >= 200 && status < 300,
  headers: { get: (name) => name === "content-type" ? "application/json" : null },
  json: async () => json,
});

test.afterEach(() => {
  globalThis.fetch = originalFetch;
  api.clearAccessToken();
  api.setUnauthorizedHandler(null);
});

test("una petición pública de acceso omite JWT y usa cookies de sesión", async () => {
  const calls = [];
  globalThis.fetch = async (url, opts) => { calls.push({url,opts}); return response(200,{ user: { id: 1 } }); };
  assert.deepEqual(await api.apiRequest("/api/v1/auth/login", {method:"POST", auth:false}), { user: { id: 1 } });
  assert.equal(calls[0].url, baseURL + "/api/v1/auth/login");
  assert.equal(calls[0].opts.credentials, "include");
  assert.equal(calls[0].opts.headers.Authorization, undefined);
});

test("POST protegido envía token JWT como Bearer y cuerpo JSON", async () => {
  api.setAccessToken("token-de-prueba");
  let sent;
  globalThis.fetch = async (url, opts) => {sent={url,opts};return response(201,{id:"p2"});};
  assert.deepEqual(await api.apiRequest("/api/v1/products", {method:"POST",body:{name:"Prueba"}}), {id:"p2"});
  assert.equal(sent.opts.headers.Authorization,"Bearer token-de-prueba");
  assert.equal(sent.opts.headers["Content-Type"],"application/json");
  assert.equal(JSON.parse(sent.opts.body).name,"Prueba");
});

test("ante 401 la API intenta refresh y reintenta con el token nuevo", async () => {
  api.setAccessToken("anterior");
  const seen=[];
  globalThis.fetch=async (url,opts) => {
    seen.push([url,opts.headers.Authorization]);
    if(url.endsWith("/auth/refresh"))return response(200,{accessToken:"nuevo",user:{role:"CLIENTE"}});
    if(opts.headers.Authorization==="Bearer anterior")return response(401,{error:"Expirado"});
    return response(200,{ok:true});
  };
  assert.deepEqual(await api.apiRequest("/api/v1/orders"),{ok:true});
  assert.equal(seen.length,3);
  assert.equal(seen[1][1],undefined);
  assert.equal(seen[2][1],"Bearer nuevo");
});

test("respuesta 403 informa falta de permisos", async () => {
  globalThis.fetch=async()=>response(403,{error:"No autorizado"});
  await assert.rejects(()=>api.apiRequest("/api/v1/products",{method:"DELETE"}), (err)=>err.status===403 && err.message==="No autorizado");
});

test("sin conexión la API devuelve un error entendible", async () => {
  globalThis.fetch=async()=>{throw new Error("Network error");};
  await assert.rejects(()=>api.apiRequest("/api/v1/products",{auth:false}), /No fue posible conectar/);
});
