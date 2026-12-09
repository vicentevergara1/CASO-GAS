#!/usr/bin/env node
/**
 * Genera los PDF del Manual de Usuario de Gas El Volcán.
 *
 * Salidas:
 *   docs/manual-usuarios/manual-usuario-v1.0.pdf          → Cliente + Administración
 *   docs/manual-usuarios/manual-usuario-cliente-v1.0.pdf  → solo Cliente
 *
 * Usa Playwright si está instalado. Si no, se conecta directamente a Chrome
 * por el protocolo DevTools (CDP), sin agregar dependencias al proyecto.
 *
 * Uso:
 *   npm run manual:pdf
 *   CHROME_BIN=/ruta/a/google-chrome npm run manual:pdf
 *
 * Instalación opcional de Playwright:
 *   npm i -D playwright && npx playwright install chromium
 */

import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const DOCS_DIR = path.dirname(fileURLToPath(import.meta.url));
const MANUAL_DIR = path.join(DOCS_DIR, 'manual-usuarios');
const SOURCE = path.join(MANUAL_DIR, 'manual-usuario.html');
const FULL_PDF = path.join(MANUAL_DIR, 'manual-usuario-v1.0.pdf');
const CLIENT_PDF = path.join(MANUAL_DIR, 'manual-usuario-cliente-v1.0.pdf');
const TITLE = 'Manual de usuario · Gas El Volcán';
const AUTHOR = 'Equipo Gas El Volcán';
const SUBJECT = 'Manual de usuario de la tienda online y del panel de administración';
const CLIENT_SUBJECT = 'Manual de usuario de la tienda online';
const VERSION = '1.0';
const DATE = '2026-12-08';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function findChrome() {
  const candidates = [
    process.env.CHROME_BIN,
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/snap/bin/chromium',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  ].filter(Boolean);

  const found = candidates.find((candidate) => {
    try {
      return fs.statSync(candidate).isFile();
    } catch {
      return false;
    }
  });

  if (!found) {
    throw new Error(
      'No encontré Chrome/Chromium. Instala Google Chrome o define CHROME_BIN.\n' +
        '  CHROME_BIN=/ruta/a/google-chrome npm run manual:pdf\n' +
        'Alternativa con Playwright: npm i -D playwright && npx playwright install chromium',
    );
  }

  return found;
}

async function waitForDevToolsPort(profileDir, child) {
  const portFile = path.join(profileDir, 'DevToolsActivePort');
  const deadline = Date.now() + 20_000;

  while (Date.now() < deadline) {
    if (child.exitCode !== null) {
      throw new Error(`Chrome terminó antes de iniciar (código ${child.exitCode}).`);
    }

    try {
      const [port] = (await fsp.readFile(portFile, 'utf8')).trim().split('\n');
      if (port) return Number(port);
    } catch {
      // Chrome todavía está escribiendo el archivo.
    }

    await delay(100);
  }

  throw new Error('Chrome no abrió el puerto de DevTools a tiempo.');
}

async function getPageTarget(port) {
  const deadline = Date.now() + 10_000;

  while (Date.now() < deadline) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/json/list`);
      const targets = await response.json();
      const page = targets.find((target) => target.type === 'page');
      if (page?.webSocketDebuggerUrl) return page;
    } catch {
      // El endpoint aún no está listo.
    }

    await delay(100);
  }

  throw new Error('No encontré una pestaña de Chrome para imprimir.');
}

class CdpClient {
  constructor(webSocket) {
    this.webSocket = webSocket;
    this.nextId = 0;
    this.pending = new Map();
    this.eventWaiters = new Map();

    webSocket.addEventListener('message', (event) => {
      const message = JSON.parse(event.data);

      if (message.id) {
        const pending = this.pending.get(message.id);
        if (!pending) return;
        this.pending.delete(message.id);

        if (message.error) {
          pending.reject(
            new Error(`${message.error.message} (código ${message.error.code})`),
          );
        } else {
          pending.resolve(message.result);
        }
        return;
      }

      if (message.method && this.eventWaiters.has(message.method)) {
        const waiters = this.eventWaiters.get(message.method);
        this.eventWaiters.delete(message.method);
        for (const waiter of waiters) waiter.resolve(message.params);
      }
    });

    webSocket.addEventListener('close', () => {
      for (const pending of this.pending.values()) {
        pending.reject(new Error('La conexión con Chrome se cerró.'));
      }
      this.pending.clear();
    });
  }

  send(method, params = {}) {
    const id = ++this.nextId;

    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`Chrome no respondió a ${method}.`));
      }, 120_000);

      this.pending.set(id, {
        resolve: (value) => {
          clearTimeout(timeout);
          resolve(value);
        },
        reject: (error) => {
          clearTimeout(timeout);
          reject(error);
        },
      });

      this.webSocket.send(JSON.stringify({ id, method, params }));
    });
  }

  waitForEvent(method, timeoutMs = 30_000) {
    return new Promise((resolve, reject) => {
      const waiter = { resolve: null };

      const timeout = setTimeout(() => {
        const waiters = this.eventWaiters.get(method) || [];
        this.eventWaiters.set(
          method,
          waiters.filter((item) => item !== waiter),
        );
        reject(new Error(`No llegó el evento ${method}.`));
      }, timeoutMs);

      waiter.resolve = (params) => {
        clearTimeout(timeout);
        resolve(params);
      };

      this.eventWaiters.set(method, [
        ...(this.eventWaiters.get(method) || []),
        waiter,
      ]);
    });
  }
}

async function waitForPageReady(cdp) {
  await cdp.send('Runtime.evaluate', {
    awaitPromise: true,
    returnByValue: true,
    expression: `(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map((image) => {
        if (image.complete) return undefined;
        return new Promise((resolve) => {
          image.addEventListener('load', resolve, { once: true });
          image.addEventListener('error', resolve, { once: true });
        });
      }));
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    })()`,
  });
}

function cleanupExpression(spec) {
  const selector = spec.withAdmin
    ? '[data-bloque="cliente"], .no-export, .screen-only'
    : '[data-bloque="admin"], .no-export, .screen-only';

  return `(() => {
    document.querySelectorAll(${JSON.stringify(selector)}).forEach((node) => node.remove());
    document.title = ${JSON.stringify(spec.title)};
    let author = document.querySelector('meta[name="author"]');
    if (!author) {
      author = document.createElement('meta');
      author.name = 'author';
      document.head.appendChild(author);
    }
    author.content = ${JSON.stringify(AUTHOR)};
    return { title: document.title, blocks: document.querySelectorAll('[data-bloque="admin"]').length };
  })()`;
}

async function printCdp(cdp, spec) {
  const base = {
    printBackground: true,
    preferCSSPageSize: true,
    displayHeaderFooter: false,
  };

  try {
    return await cdp.send('Page.printToPDF', {
      ...base,
      generateTaggedPDF: true,
      generateDocumentOutline: true,
    });
  } catch {
    // Versiones antiguas de Chrome no aceptan estas dos opciones.
    return cdp.send('Page.printToPDF', base);
  }
}

async function generateWithCdp(chromePath) {
  const profileDir = await fsp.mkdtemp(path.join(os.tmpdir(), 'manual-pdf-chrome-'));
  const child = spawn(
    chromePath,
    [
      '--headless=new',
      '--disable-gpu',
      '--disable-dev-shm-usage',
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-extensions',
      '--allow-file-access-from-files',
      '--force-color-profile=srgb',
      '--hide-scrollbars',
      '--remote-debugging-port=0',
      `--user-data-dir=${profileDir}`,
      'about:blank',
    ],
    { stdio: 'ignore' },
  );

  let socket;

  try {
    const port = await waitForDevToolsPort(profileDir, child);
    const target = await getPageTarget(port);

    socket = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      socket.addEventListener('open', resolve, { once: true });
      socket.addEventListener('error', reject, { once: true });
    });

    const cdp = new CdpClient(socket);
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');

    for (const spec of specs()) {
      const loaded = cdp.waitForEvent('Page.loadEventFired');
      const navigation = await cdp.send('Page.navigate', {
        url: pathToFileURL(SOURCE).href,
      });

      if (navigation.errorText) {
        throw new Error(`No se pudo abrir el HTML: ${navigation.errorText}`);
      }

      await loaded;
      await cdp.send('Runtime.evaluate', {
        awaitPromise: true,
        returnByValue: true,
        expression: cleanupExpression(spec),
      });
      await waitForPageReady(cdp);

      const result = await printCdp(cdp, spec);
      if (!result?.data) throw new Error('Chrome no devolvió el PDF.');

      await fsp.writeFile(spec.output, Buffer.from(result.data, 'base64'));
      console.log(`✓ ${path.basename(spec.output)} (${spec.label})`);
    }
  } finally {
    try {
      socket?.close();
    } catch {
      // La conexión ya pudo haberse cerrado.
    }
    const exited = new Promise((resolve) => child.once('exit', resolve));
    try {
      child.kill('SIGTERM');
    } catch {
      // El proceso ya pudo haber terminado.
    }
    await Promise.race([exited, delay(1500)]);
    if (child.exitCode === null && child.signalCode === null) {
      try {
        child.kill('SIGKILL');
      } catch {
        // El proceso ya pudo haber terminado.
      }
      await Promise.race([exited, delay(800)]);
    }
    await fsp.rm(profileDir, { recursive: true, force: true, maxRetries: 8, retryDelay: 150 });
  }
}

async function generateWithPlaywright(chromePath) {
  let playwright;

  try {
    playwright = await import('playwright');
  } catch {
    return false;
  }

  let browser;

  try {
    browser = await playwright.chromium.launch({
      headless: true,
      executablePath: chromePath,
      args: ['--no-sandbox', '--allow-file-access-from-files'],
    });

    for (const spec of specs()) {
      const page = await browser.newPage();
      await page.goto(pathToFileURL(SOURCE).href, { waitUntil: 'load' });
      await page.evaluate(cleanupExpression(spec));
      await page.evaluate(
        () =>
          new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(resolve)),
          ),
      );

      const common = {
        path: spec.output,
        format: 'A4',
        printBackground: true,
        preferCSSPageSize: true,
        displayHeaderFooter: false,
      };

      try {
        await page.pdf({ ...common, tagged: true, outline: true });
      } catch {
        await page.pdf(common);
      }

      await page.close();
      console.log(`✓ ${path.basename(spec.output)} (${spec.label})`);
    }

    return true;
  } catch (error) {
    console.warn(`Playwright no pudo generar los PDF: ${error.message}`);
    return false;
  } finally {
    await browser?.close().catch(() => {});
  }
}

function specs() {
  return [
    {
      output: FULL_PDF,
      label: 'Cliente + Administración',
      title: `${TITLE} · Completo`,
      withAdmin: true,
    },
    {
      output: CLIENT_PDF,
      label: 'solo Cliente',
      title: `${TITLE} · Cliente`,
      withAdmin: false,
    },
  ];
}

function pdfDate(date = new Date()) {
  const pad = (value) => String(value).padStart(2, '0');
  return `D:${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}${pad(date.getUTCSeconds())}+00'00'`;
}

function pdfString(value) {
  const bytes = Buffer.from(String(value), 'utf16le');
  for (let index = 0; index < bytes.length; index += 2) {
    const first = bytes[index];
    bytes[index] = bytes[index + 1];
    bytes[index + 1] = first;
  }
  return `<FEFF${bytes.toString('hex').toUpperCase()}>`;
}

/**
 * Chrome no usa <meta name="author"> en el PDF. Añade un objeto /Info con
 * una actualización incremental de la tabla xref, sin tocar el contenido.
 */
function patchPdfMetadata(file, { title, subject }) {
  const original = fs.readFileSync(file);
  const text = original.toString('latin1');
  const startxrefIndex = text.lastIndexOf('startxref');
  if (startxrefIndex < 0) throw new Error(`PDF sin startxref: ${file}`);

  const prevXref = Number(
    text.slice(startxrefIndex).match(/startxref\s+(\d+)/)?.[1],
  );
  const trailerIndex = text.lastIndexOf('trailer', startxrefIndex);
  if (!Number.isFinite(prevXref) || trailerIndex < 0) {
    throw new Error(`PDF inesperado: ${file}`);
  }

  const trailer = text.slice(trailerIndex, startxrefIndex);
  const root = trailer.match(/\/Root\s+(\d+\s+\d+\s+R)/)?.[1];
  const size = Number(trailer.match(/\/Size\s+(\d+)/)?.[1]);
  if (!root || !Number.isFinite(size)) {
    throw new Error(`PDF sin /Root o /Size: ${file}`);
  }

  const infoObjectNumber = size;
  const now = pdfDate();
  const info = [
    '<<',
    `/Title ${pdfString(title)}`,
    `/Author ${pdfString(AUTHOR)}`,
    `/Subject ${pdfString(subject || SUBJECT)}`,
    `/Creator ${pdfString('Gas El Volcán · Manual de usuario')}`,
    `/Producer ${pdfString('Chrome/CDP · generar-pdf.mjs')}`,
    `/CreationDate (${now})`,
    `/ModDate (${now})`,
    '>>',
  ].join(' ');

  const infoBuffer = Buffer.from(
    `${infoObjectNumber} 0 obj\n${info}\nendobj\n`,
    'latin1',
  );
  const infoOffset = original.length;
  const xrefOffset = infoOffset + infoBuffer.length;
  const xrefHeader = `xref\n${infoObjectNumber} 1\n${String(infoOffset).padStart(10, '0')} 00000 n \n`;
  const trailerBuffer = Buffer.from(
    `trailer\n<< /Size ${infoObjectNumber + 1} /Root ${root} /Info ${infoObjectNumber} 0 R /Prev ${prevXref} >>\nstartxref\n${xrefOffset}\n%%EOF\n`,
    'latin1',
  );

  fs.writeFileSync(
    file,
    Buffer.concat([original, infoBuffer, Buffer.from(xrefHeader, 'latin1'), trailerBuffer]),
  );
}

function verifyPdf(file, { withAdmin }) {
  if (!fs.existsSync(file)) throw new Error(`No existe ${file}`);

  let info = '';
  try {
    info = execFileSync('pdfinfo', [file], { encoding: 'utf8' });
  } catch {
    console.warn(`⚠ No pude ejecutar pdfinfo para ${path.basename(file)}.`);
  }

  let text = '';
  try {
    text = execFileSync('pdftotext', [file, '-'], { encoding: 'utf8' });
  } catch {
    console.warn(`⚠ No pude ejecutar pdftotext para ${path.basename(file)}.`);
  }

  if (/ANEXO INTERNO|NO EXPORTAR A PDF/i.test(text)) {
    throw new Error(`El anexo interno aparece en ${path.basename(file)}.`);
  }

  if (!withAdmin) {
    const leaked = [
      'PARTE II',
      'Manual de Administración',
      'Acceso y roles',
      'Gestión de catálogo',
      'Gestión de usuarios y mensajes',
      'Gestión de pedidos',
    ].find((heading) => text.includes(heading));

    if (leaked) {
      throw new Error(
        `La Parte II aparece en ${path.basename(file)} (encontré “${leaked}”).`,
      );
    }
  }

  const pages = Number(info.match(/^Pages:\s+(\d+)/m)?.[1] || 0);
  const tagged = /^Tagged:\s+yes/m.test(info);
  const size = info.match(/^Page size:\s+(.+)$/m)?.[1]?.trim() || 'sin dato';
  const title = info.match(/^Title:\s+(.+)$/m)?.[1]?.trim() || 'sin título';
  const author = info.match(/^Author:\s+(.+)$/m)?.[1]?.trim() || 'sin autor';

  if (pages < 2) throw new Error(`El PDF ${path.basename(file)} no tiene páginas.`);

  return { pages, tagged, size, title, author };
}

async function main() {
  if (!fs.existsSync(SOURCE)) {
    throw new Error(`No existe el HTML fuente: ${SOURCE}`);
  }

  const chromePath = findChrome();
  console.log(`Chrome: ${chromePath}`);
  console.log(`Fuente: ${path.basename(SOURCE)}`);

  const usedPlaywright = await generateWithPlaywright(chromePath);
  if (!usedPlaywright) {
    console.log('Playwright no disponible; usando Chrome por CDP.');
    await generateWithCdp(chromePath);
  }

  patchPdfMetadata(FULL_PDF, { title: `${TITLE} · Completo`, subject: SUBJECT });
  patchPdfMetadata(CLIENT_PDF, { title: `${TITLE} · Cliente`, subject: CLIENT_SUBJECT });

  console.log('\nVerificación rápida:');
  for (const [file, options] of [
    [FULL_PDF, { withAdmin: true }],
    [CLIENT_PDF, { withAdmin: false }],
  ]) {
    const result = verifyPdf(file, options);
    console.log(
      `  ${path.basename(file)} → ${result.pages} páginas · ${result.size} · ` +
        `etiquetado: ${result.tagged ? 'sí' : 'no'} · autor: ${result.author}`,
    );
  }

  console.log('\nListo. Revisa visualmente ambos PDF antes de publicar.');
}

main().catch((error) => {
  console.error(`\nError: ${error.message}`);
  process.exitCode = 1;
});
