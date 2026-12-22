import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

const singleFile = process.env.BUILD_SINGLEFILE === '1';

export default defineConfig({
  base: './',
  plugins: singleFile ? [viteSingleFile()] : [],
  build: {
    target: 'es2022',
    outDir: singleFile ? 'dist-singlefile' : 'dist',
    assetsInlineLimit: singleFile ? 100_000_000 : 4096,
  },
});
