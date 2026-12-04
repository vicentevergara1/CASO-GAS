import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = path => readFileSync(new URL(path, import.meta.url), "utf8");

test("frontend: el build y las pruebas no dependen de AWS encendida", () => {
  const yaml = read("../.github/workflows/deploy.yml");
  const build = yaml.split("  build:")[1]?.split("  deploy:")[0] || "";
  assert.ok(build.includes("npm run build"));
  assert.ok(build.includes("npm run test:evaluacion"));
  assert.ok(!build.includes("node scripts/validar-api-publica.mjs"));
  assert.ok(yaml.includes("workflow_dispatch"));
  assert.ok(yaml.includes("comprobar-aws:"));
});

test("frontend: la API pública y el despacho apuntan al mismo servidor HTTPS", () => {
  const env = read("../.env.production");
  const root = env.match(/^VITE_API_BASE_URL=(\S+)$/m)?.[1];
  const dispatch = env.match(/^VITE_DISPATCH_API_BASE_URL=(\S+)$/m)?.[1];
  assert.ok(root && dispatch, "Faltan URLs del frontend");
  assert.equal(new URL(root).protocol, "https:");
  assert.equal(dispatch, `${root}/dispatch`);
});
