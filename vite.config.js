import { defineConfig } from 'vite';

export default defineConfig({
  base: '/palm-tales/',
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    target: 'es2019'
  }
});
