import { defineConfig } from '@playwright/test'

const baseURL = process.env.TEST_URL || 'http://127.0.0.1:55123'
export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 45000,
  workers: 3,
  fullyParallel: true,
  reporter: 'list',
  webServer: process.env.TEST_URL
    ? undefined
    : {
        command: 'node .output/server/index.mjs',
        url: baseURL,
        env: { PORT: '55123', HOST: '127.0.0.1' },
      },
  use: { baseURL, reducedMotion: 'reduce', trace: 'retain-on-failure' },
})
