import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const libCoverage = require("istanbul-lib-coverage");
const { createSourceMapStore } = require("istanbul-lib-source-maps");

const coverageFile = "coverage/coverage-final.json";
const sourceMapFile = ".karma-build/components.spec.js.map";

if (!fs.existsSync(coverageFile)) {
  console.error(`No existe ${coverageFile}. Ejecuta npm run test:evaluacion.`);
  process.exit(1);
}
if (!fs.existsSync(sourceMapFile)) {
  console.error(`No existe ${sourceMapFile}. Ejecuta npm run test:evaluacion.`);
  process.exit(1);
}

const rawCoverage = JSON.parse(fs.readFileSync(coverageFile, "utf8"));
const sourceMap = JSON.parse(fs.readFileSync(sourceMapFile, "utf8"));
const coverageKeys = Object.keys(rawCoverage);
if (coverageKeys.length !== 1) {
  console.error(
    "Se esperaba un único archivo de cobertura del bundle de pruebas.",
  );
  process.exit(1);
}
const store = createSourceMapStore();
store.registerMap(coverageKeys[0], sourceMap);

const remapped = await store.transformCoverage(
  libCoverage.createCoverageMap(rawCoverage),
);

const files = remapped
  .files()
  .filter(
    (file) => file.includes("/src/services/") || file.includes("/src/shared/"),
  )
  .sort();

if (files.length === 0) {
  console.error("La cobertura no contiene archivos de services/ o shared/.");
  process.exit(1);
}

function collectSourceFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return collectSourceFiles(fullPath);
    if (!/\.(js|jsx)$/.test(entry.name) || entry.name === "types.js") {
      return [];
    }
    return [path.resolve(fullPath)];
  });
}

const expectedFiles = [
  ...collectSourceFiles("src/services"),
  ...collectSourceFiles("src/shared"),
];
const missingFiles = expectedFiles.filter((file) => !files.includes(file));

if (missingFiles.length > 0) {
  console.error(
    `Faltan archivos sin cobertura en el reporte:\n${missingFiles.join("\n")}`,
  );
  process.exit(1);
}

const totals = {
  statements: { covered: 0, total: 0 },
  branches: { covered: 0, total: 0 },
  functions: { covered: 0, total: 0 },
  lines: { covered: 0, total: 0 },
};

console.log("Cobertura remapeada de src/services y src/shared:");
for (const file of files) {
  const summary = remapped.fileCoverageFor(file).toSummary().data;
  for (const key of Object.keys(totals)) {
    totals[key].covered += summary[key].covered;
    totals[key].total += summary[key].total;
  }
  console.log(
    `${file}: statements ${summary.statements.pct.toFixed(2)}%, branches ${summary.branches.pct.toFixed(2)}%, functions ${summary.functions.pct.toFixed(2)}%, lines ${summary.lines.pct.toFixed(2)}%`,
  );
}

const minimum = Number(process.env.COBERTURA_MINIMA ?? 70);
let failed = false;
for (const [key, value] of Object.entries(totals)) {
  const pct = value.total === 0 ? 100 : (value.covered / value.total) * 100;
  console.log(`${key}: ${pct.toFixed(2)}% (${value.covered}/${value.total})`);
  if (pct < minimum) failed = true;
}

if (failed) {
  console.error(
    `La cobertura de services/ y shared/ debe ser al menos ${minimum}%.`,
  );
  process.exit(1);
}
