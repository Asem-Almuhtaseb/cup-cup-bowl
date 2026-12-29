import { defineConfig, devices } from '@playwright/test';

const PORT = 8799;
const DATABASE = '--persist-to .wrangler/browser-tests'; // not the database of "npm run dev"

export default defineConfig({
  testDir: 'tests/browser',
  fullyParallel: true,
  use: {
    ...devices['Pixel 7'],
    channel: 'chrome', // the normal Chrome on this computer, so there is nothing to download
    baseURL: `http://localhost:${PORT}`,
  },
  webServer: {
    command: `npx wrangler d1 migrations apply DB --local ${DATABASE} && npx wrangler dev --port ${PORT} ${DATABASE}`,
    url: `http://localhost:${PORT}`,
  },
});
