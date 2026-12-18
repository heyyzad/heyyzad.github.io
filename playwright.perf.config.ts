import { defineConfig } from '@playwright/test';
import base from './playwright.config';

// Smoothness checks: Edge on the real graphics chip, one test at a time so
// nothing else competes for frames. Run on mains power: `npm run test:perf`.
export default defineConfig({
  ...base,
  testDir: 'tests/perf',
  testMatch: '*.perf.ts',
  fullyParallel: false,
  workers: 1,
  timeout: 120_000,
  use: {
    ...base.use,
    channel: 'msedge',
    launchOptions: { args: ['--enable-gpu', '--use-angle=d3d11', '--ignore-gpu-blocklist'] },
  },
});
