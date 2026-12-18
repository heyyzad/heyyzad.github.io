import { defineConfig, devices } from '@playwright/test';
import { env } from './src/lib/env';

const PORT = 4173;

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  reporter: [['list']],
  use: { baseURL: `http://localhost:${PORT}${env.basePath}/`, ...devices['Desktop Chrome'] },
  webServer: {
    command: `node scripts/serve-out.mjs ${PORT}`,
    url: `http://localhost:${PORT}${env.basePath}/`,
    reuseExistingServer: false,
  },
});
