import { workspaceRoot } from '@nx/devkit';
import { nxE2EPreset } from '@nx/playwright/preset';
import { defineConfig, devices } from '@playwright/test';

const webPort = Number(process.env.E2E_WEB_PORT ?? '4310');
const apiPort = Number(process.env.E2E_WEB_API_PORT ?? '3310');
const baseURL = `http://127.0.0.1:${webPort}`;
const apiOrigin = `http://127.0.0.1:${apiPort}`;

export default defineConfig({
  ...nxE2EPreset(import.meta.dirname, { openHtmlReport: 'never' }),
  forbidOnly: true,
  retries: 0,
  use: {
    baseURL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: [
    {
      name: 'Nest API',
      command: 'node apps/api/dist/main.js',
      cwd: workspaceRoot,
      env: { HOST: '127.0.0.1', PORT: String(apiPort) },
      url: `${apiOrigin}/api/health`,
      reuseExistingServer: false,
      gracefulShutdown: { signal: 'SIGTERM', timeout: 1_000 },
    },
    {
      name: 'Vite preview',
      command: `pnpm exec vite preview --config apps/web/vite.config.mts --host 127.0.0.1 --port ${webPort} --strictPort`,
      cwd: workspaceRoot,
      env: { API_ORIGIN: apiOrigin },
      url: baseURL,
      reuseExistingServer: false,
      gracefulShutdown: { signal: 'SIGTERM', timeout: 1_000 },
    },
  ],
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
