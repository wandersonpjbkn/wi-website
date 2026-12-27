import { fileURLToPath, URL } from 'node:url'

import { reactRouter } from '@react-router/dev/vite'
import { defineConfig, type Plugin } from 'vite'

/** Publishing without a way to get in touch would go unnoticed, so the build stops instead. */
const requireContact = (): Plugin => {
  let email: string | undefined

  return {
    name: 'require-contact',
    apply: 'build',
    configResolved(config) {
      email = config.env.VITE_BASE_EMAIL
    },
    buildStart() {
      if (!email) this.error('VITE_BASE_EMAIL is not set. Copy .env.example to .env and fill it in.')
    },
  }
}

export default defineConfig({
  plugins: [requireContact(), reactRouter()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
