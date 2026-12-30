import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    outDir: 'assets/js',
    emptyOutDir: false,
    rollupOptions: {
      input: resolve(__dirname, 'src/js/main.js'),
      output: {
        entryFileNames: 'main.js',
        format: 'iife',
      }
    }
  }
});
