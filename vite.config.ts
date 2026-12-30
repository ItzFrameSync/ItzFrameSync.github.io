import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base path defaults to '/' for ItzFrameSync.github.io; override with VITE_BASE_PATH for project pages.
const base = process.env.VITE_BASE_PATH || '/';

export default defineConfig({
  base,
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
  server: {
    port: 5173,
    strictPort: false,
  },
});
