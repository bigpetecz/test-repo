import { defineConfig } from 'vitest/config';
import unitConfig from './vitest.config.mjs';

export default defineConfig({
  ...unitConfig,
  test: {
    ...unitConfig.test,
    name: 'api-integration',
    include: ['src/**/*.integration.spec.ts'],
    exclude: [],
  },
});
