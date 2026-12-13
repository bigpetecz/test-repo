import { resolve } from 'node:path';
import { nxReadySignal } from '@nx/vite/plugins/nx-ready-signal.plugin';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

const workspaceRoot = resolve(import.meta.dirname, '../..');
const proxy = {
  '/api': process.env.API_ORIGIN ?? 'http://127.0.0.1:3000',
};

export default defineConfig({
  root: import.meta.dirname,
  cacheDir: '../../node_modules/.vite/apps/web',
  server: { host: '127.0.0.1', port: 4200, strictPort: true, proxy },
  preview: { host: '127.0.0.1', port: 4300, strictPort: true, proxy },
  plugins: [react(), nxReadySignal()],
  build: {
    outDir: './dist',
    emptyOutDir: true,
  },
  test: {
    name: 'web',
    globals: false,
    environment: 'jsdom',
    passWithNoTests: false,
    include: ['src/**/*.{spec,test}.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      reportsDirectory: resolve(workspaceRoot, 'coverage/apps/web'),
      reporter: ['text', ['lcovonly', { projectRoot: workspaceRoot }]],
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['**/*.{spec,test,d}.{ts,tsx}'],
      thresholds: { branches: 85 },
    },
  },
});
