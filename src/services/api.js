import { env } from "../config/env.js";

const DEFAULT_TIMEOUT = 12000;
let accessToken = null;

export class ApiError extends Error {
  constructor(message, { status = 0, code = "API_ERROR", cause } = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.cause = cause;
  }
}

export function setAccessToken(token) {
  accessToken = token || null;
}

export function clearAccessToken() {
  accessToken = null;
}

export function getAccessToken() {
  return accessToken;
}

async function parseResponse(response) {
  if (response.status === 204) return null;
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

function buildUrl(path) {
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${env.apiUrl}/api/v1${normalized}`;
}

/**
 * Cliente HTTP mínimo del contrato v2.
 *
 * El access token vive en memoria y se adjunta solo si existe. El refresh token
 * viaja en la cookie HttpOnly, por eso todas las peticiones usan credentials.
 *
 * @param {string} path Ruta relativa a `/api/v1` o URL absoluta.
 * @param {RequestInit & { timeout?: number }} [options]
 * @returns {Promise<any>}
 */
export async function request(path, options = {}) {
  const {
    method = "GET",
    body,
    headers = {},
    signal,
    credentials = "include",
    timeout = DEFAULT_TIMEOUT,
    ...rest
  } = options;

  const controller = new AbortController();
  let timedOut = false;
  const timeoutId = window.setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeout);
  const abortFromCaller = () => controller.abort();

  if (signal?.aborted) controller.abort();
  else signal?.addEventListener("abort", abortFromCaller, { once: true });

  try {
    const response = await fetch(buildUrl(path), {
      ...rest,
      method,
      credentials,
      headers: {
        Accept: "application/json",
        ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        ...headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });

    const data = await parseResponse(response);

    if (!response.ok) {
      const message =
        data && typeof data === "object" && data.error
          ? data.error
          : `La solicitud falló con estado ${response.status}.`;
      throw new ApiError(message, {
        status: response.status,
        code: response.status === 401 ? "UNAUTHORIZED" : "HTTP_ERROR",
      });
    }

    return data;
  } catch (reason) {
    if (reason instanceof ApiError) throw reason;

    if (timedOut) {
      throw new ApiError("La solicitud tardó demasiado. Intenta nuevamente.", {
        code: "TIMEOUT",
        cause: reason,
      });
    }

    if (signal?.aborted) {
      throw new ApiError("La solicitud fue cancelada.", {
        code: "ABORTED",
        cause: reason,
      });
    }

    throw new ApiError(
      "No se pudo conectar con el servidor. Revisa tu conexión.",
      {
        code: "NETWORK_ERROR",
        cause: reason,
      },
    );
  } finally {
    window.clearTimeout(timeoutId);
    signal?.removeEventListener("abort", abortFromCaller);
  }
}
