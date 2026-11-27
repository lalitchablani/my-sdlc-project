import { defineConfig, devices } from '@playwright/test';

const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? 'http://localhost:3000';
const apiToken = process.env.API_AUTH_TOKEN ?? '';

export default defineConfig({
  testDir: './tests/api',
  fullyParallel: true,
  reporter: 'list',
  use: {
    baseURL,
    // Default request headers applied to every API request.
    // The bearer token is added here when API_AUTH_TOKEN is set so every
    // authenticated request carries it automatically. Tests can still opt out
    // or override per-request via the API client helper.
    extraHTTPHeaders: apiToken ? { Authorization: `Bearer ${apiToken}` } : {},
  },
  projects: [
    {
      name: 'api',
      use: devices['Desktop Chrome'],
    },
  ],
});
