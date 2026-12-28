import { defineConfig, devices } from '@playwright/test'

const PORT = 4190

export default defineConfig({
  testDir: './e2e',
  forbidOnly: !!process.env.CI,
  use: {
    baseURL: `http://localhost:${PORT}`,
    storageState: {
      cookies: [],
      origins: [{ origin: `http://localhost:${PORT}`, localStorage: [{ name: 'consent', value: 'rejected' }] }],
    },
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: 'yarn build && yarn preview',
    url: `http://localhost:${PORT}`,
    env: {
      VITE_BASE_EMAIL: 'contato@example.com',
      VITE_BASE_PHONE: '+55 (11) 90000-0000',
      VITE_CDN_URL: 'https://cdn.example.com',
      VITE_GTM_ID: 'GTM-TEST',
      PORT: `${PORT}`,
    },
    timeout: 120_000,
  },
})
