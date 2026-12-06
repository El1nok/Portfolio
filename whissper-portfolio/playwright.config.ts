import { defineConfig, devices } from '@playwright/test';

const previewURL = 'http://127.0.0.1:3061';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  workers: 2,
  reporter: 'list',
  use: {
    ...devices['Desktop Chrome'],
    baseURL: previewURL,
    reducedMotion: 'reduce',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'pnpm exec next start --hostname 127.0.0.1 --port 3061',
    url: previewURL,
    env: {
      TELEGRAM_BOT_TOKEN: '',
      TELEGRAM_CHAT_ID: '',
      UPSTASH_REDIS_REST_URL: '',
      UPSTASH_REDIS_REST_TOKEN: '',
    },
    timeout: 45_000,
  },
});
