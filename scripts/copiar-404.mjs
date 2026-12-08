import { copyFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));

try {
  await copyFile(path.join(dist, "index.html"), path.join(dist, "404.html"));
  console.log("GitHub Pages: dist/404.html generado.");
} catch (reason) {
  console.error(
    "No se pudo generar dist/404.html. Ejecuta primero `vite build`.",
  );
  throw reason;
}
