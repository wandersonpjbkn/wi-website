import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vitest/config'

// Separate from vite.config.ts: the React Router plugin only makes sense for the app build.
export default defineConfig({
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  test: {
    environment: 'jsdom',
    include: ['src/**/*.spec.{ts,tsx}'],
    setupFiles: ['./vitest.setup.ts'],
    env: { VITE_BASE_EMAIL: 'contato@example.com', VITE_SITE_URL: 'https://example.com' },
  },
})
