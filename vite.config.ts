import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `npm run build`        → chunked build for GitHub Pages (https://msaiyed786.github.io/Revision.App/)
// `npm run build:single` → one self-contained dist/index.html (offline preview / sharing)
export default defineConfig(({ mode }) => ({
  base: mode === 'single' ? './' : '/Revision.App/',
  plugins: [react(), ...(mode === 'single' ? [viteSingleFile()] : [])],
}));
