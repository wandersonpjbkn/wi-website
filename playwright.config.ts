import { defineConfig, devices } from '@playwright/test'

const PORT = 4190

export default defineConfig({
  testDir: './e2e',
  forbidOnly: !!process.env.CI,
  use: { baseURL: `http://localhost:${PORT}` },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: 'yarn build && yarn preview',
    url: `http://localhost:${PORT}`,
    env: { VITE_BASE_EMAIL: 'contato@example.com', VITE_CDN_URL: 'https://cdn.example.com', PORT: `${PORT}` },
    timeout: 120_000,
  },
})
