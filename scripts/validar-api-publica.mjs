import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

export const FRONTEND_ORIGIN = "https://vicentevergara1.github.io";

export function readProductionApiUrl(file = ".env.production") {
  const config = readFileSync(file, "utf8");
  const values = config.split(/\r?\n/)
    .map(line => line.trim())
    .filter(line => line && !line.startsWith("#") && line.startsWith("VITE_API_BASE_URL="));
  if (values.length !== 1) throw new Error(`Se requiere una única VITE_API_BASE_URL en ${file}.`);
  const raw = values[0].slice("VITE_API_BASE_URL=".length).trim();
  let url;
  try { url = new URL(raw); } catch { throw new Error("VITE_API_BASE_URL no es una URL válida."); }
  if (url.protocol !== "https:" || !url.hostname || url.username || url.password ||
      url.port || url.pathname !== "/" || url.search || url.hash || raw.endsWith("/")) {
    throw new Error("VITE_API_BASE_URL debe ser un origen HTTPS público sin /api, ruta ni barra final.");
  }
  if (url.hostname === "localhost" || url.hostname === "127.0.0.1" || url.hostname === "0.0.0.0" ||
      url.hostname.endsWith(".local")) {
    throw new Error("VITE_API_BASE_URL no puede apuntar a un host local.");
  }
  return url.origin;
}

async function fetchChecked(apiBase, path, options) {
  try {
    return await fetch(apiBase + path, options);
  } catch (error) {
    const code = error?.cause?.code || error?.code || error?.message || "error desconocido";
    throw new Error(`${path}: no se pudo conectar a ${apiBase} (${code}). Comprueba que EC2 esté Running, que Caddy responda en 443 y que Spring Boot esté activo.`, { cause: error });
  }
}

async function checkProtected(apiBase, path) {
  const response = await fetchChecked(apiBase, path, {
    headers: { Origin: FRONTEND_ORIGIN, Accept: "application/json" },
    signal: AbortSignal.timeout(15000),
  });
  if (response.headers.get("access-control-allow-origin") !== FRONTEND_ORIGIN ||
      response.headers.get("access-control-allow-credentials")?.toLowerCase() !== "true") {
    throw new Error(`${path}: CORS no permite ${FRONTEND_ORIGIN} con credenciales.`);
  }
  if (response.status !== 401) {
    throw new Error(`${path}: se esperaba HTTP 401 sin sesión por el requisito de privacidad de Forma C (recibido ${response.status}).`);
  }
  if (!(response.headers.get("content-type") || "").includes("json")) {
    throw new Error(`${path}: el error de autenticación debe ser JSON.`);
  }
}

export async function validatePublicApi(apiBase = readProductionApiUrl()) {
  await checkProtected(apiBase, "/api/v1/products");
  await checkProtected(apiBase, "/api/v1/categories");
  await checkProtected(apiBase, "/dispatch/api/v1/deliveries");
  for (const path of ["/api/v1/products", "/dispatch/api/v1/deliveries"]) {
    const response = await fetchChecked(apiBase, path, {
      method: "OPTIONS",
      headers: {
        Origin: FRONTEND_ORIGIN,
        "Access-Control-Request-Method": "GET",
        "Access-Control-Request-Headers": "authorization,content-type",
      },
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok || response.headers.get("access-control-allow-origin") !== FRONTEND_ORIGIN) {
      throw new Error(`${path}: preflight CORS incorrecto (${response.status}).`);
    }
  }
  console.log(`API segura y servicio de despachos encontrados: ${apiBase} | autenticación obligatoria y CORS OK`);
  return { protected: true, dispatch: true };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  validatePublicApi().catch(error => {
    console.error(`::error::Validación independiente de AWS fallida: ${error.message}`);
    process.exitCode = 1;
  });
}
