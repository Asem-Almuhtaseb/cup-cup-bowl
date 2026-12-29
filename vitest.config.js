import { cloudflareTest, readD1Migrations } from '@cloudflare/vitest-plugin';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    projects: [
      {
        test: { name: 'game', include: ['tests/game/*.test.js'] },
      },
      {
        // These run inside the real Workers runtime, with a real (local, empty) D1 database.
        plugins: [
          cloudflareTest(async () => ({
            wrangler: { configPath: './wrangler.jsonc' },
            miniflare: { bindings: { MIGRATIONS: await readD1Migrations('./migrations') } },
          })),
        ],
        test: {
          name: 'server',
          include: ['tests/server/*.test.js'],
          setupFiles: ['tests/server/setup.js'],
        },
      },
    ],
  },
});
