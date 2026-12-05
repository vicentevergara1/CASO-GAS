import { clearAccessToken, request, setAccessToken } from "./api.js";

let refreshPromise = null;

function applySession(session) {
  if (session?.accessToken) setAccessToken(session.accessToken);
  return session;
}

export async function login(credentials) {
  const session = await request("/auth/login", {
    method: "POST",
    body: credentials,
  });
  return applySession(session);
}

export async function register(payload) {
  const session = await request("/auth/register", {
    method: "POST",
    body: payload,
  });
  return applySession(session);
}

/**
 * Renueva la sesión una sola vez aunque varios componentes lo soliciten.
 * El backend rota el refresh token, así que dos llamadas simultáneas podrían
 * invalidar la cookie de la otra.
 */
export function refreshSession() {
  if (!refreshPromise) {
    refreshPromise = request("/auth/refresh", { method: "POST" })
      .then(applySession)
      .catch((reason) => {
        clearAccessToken();
        throw reason;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
}

export async function logout() {
  try {
    await request("/auth/logout", { method: "POST" });
  } finally {
    clearAccessToken();
  }
}

export function me() {
  return request("/auth/me");
}
