const requestedMode = String(
  import.meta.env.VITE_API_MODE ?? "mock",
).toLowerCase();
const mode = requestedMode === "real" ? "real" : "mock";
const apiUrl = String(
  import.meta.env.VITE_API_URL ?? "http://localhost:8080",
).replace(/\/+$/, "");
const isProduction = Boolean(import.meta.env.PROD);

if (isProduction && mode === "mock") {
  console.warn(
    "[env] La compilación de producción usa VITE_API_MODE=mock. " +
      "Configura VITE_API_MODE=real cuando el backend esté disponible.",
  );
}

export const env = Object.freeze({
  mode,
  apiUrl,
  isProduction,
  publicStore: import.meta.env.VITE_PUBLIC_STORE !== "false",
  dispatchUrl: String(
    import.meta.env.VITE_DISPATCH_API_URL ?? "http://localhost:8081",
  ).replace(/\/+$/, ""),
});
