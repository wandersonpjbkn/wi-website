import { fileURLToPath, URL } from 'node:url'

import { reactRouter } from '@react-router/dev/vite'
import { defineConfig, type Plugin } from 'vite'

const REQUIRED = ['VITE_BASE_EMAIL', 'VITE_BASE_PHONE', 'VITE_CDN_URL']

const requireEnv = (): Plugin => {
  let missing: string[] = []

  return {
    name: 'require-env',
    apply: 'build',
    configResolved(config) {
      missing = REQUIRED.filter(name => !config.env[name])
    },
    buildStart() {
      if (missing.length) this.error(`Missing in .env: ${missing.join(', ')}. See .env.example.`)
    },
  }
}

export default defineConfig({
  plugins: [requireEnv(), reactRouter()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
