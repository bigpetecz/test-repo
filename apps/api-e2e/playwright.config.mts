import { workspaceRoot } from '@nx/devkit';
import { nxE2EPreset } from '@nx/playwright/preset';
import { defineConfig } from '@playwright/test';

const port = Number(process.env.E2E_API_PORT ?? '3311');
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  ...nxE2EPreset(import.meta.dirname, { openHtmlReport: 'never' }),
  forbidOnly: true,
  retries: 0,
  use: { baseURL, trace: 'retain-on-failure' },
  webServer: {
    name: 'Nest API',
    command: 'node apps/api/dist/main.js',
    cwd: workspaceRoot,
    env: { HOST: '127.0.0.1', PORT: String(port) },
    url: `${baseURL}/api/health`,
    reuseExistingServer: false,
    gracefulShutdown: { signal: 'SIGTERM', timeout: 1_000 },
  },
  projects: [{ name: 'api' }],
});
