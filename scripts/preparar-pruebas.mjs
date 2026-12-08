import { build } from 'vite';
import react from '@vitejs/plugin-react';
import { createInstrumenter } from 'istanbul-lib-instrument';
import { relative } from 'node:path';

const sourceCoverage = {
  name: 'cobertura-codigo-fuente',
  enforce: 'post',
  transform(code, id) {
    const file = relative(process.cwd(), id).replaceAll('\\', '/');
    if (!file.startsWith('src/') || file.startsWith('src/tests/') || !/\.jsx?$/.test(file)) return;
    const instrumenter = createInstrumenter({ esModules: true, produceSourceMap: true, compact: false });
    const output = instrumenter.instrumentSync(code, file, this.getCombinedSourcemap());
    return { code: output, map: instrumenter.lastSourceMap() };
  },
};

await build({
  configFile: false,
  root: process.cwd(),
  base: '/',
  mode: 'test',
  plugins: [react(), sourceCoverage],
  define: { 'process.env.NODE_ENV': JSON.stringify('development') },
  build: {
    outDir: '.karma-build',
    emptyOutDir: true,
    copyPublicDir: true,
    minify: false,
    sourcemap: true,
    lib: {
      entry: 'src/tests/components.spec.jsx',
      name: 'PruebasGasElVolcan',
      formats: ['iife'],
      fileName: () => 'components.spec.js'
    }
  }
});
