import { glob, readFile } from 'node:fs/promises'

import { loadEnv } from 'vite'

const { VITE_CDN_URL } = loadEnv('production', process.cwd())
const pages = await Array.fromAsync(glob('build/client/**/*.html'))
if (!VITE_CDN_URL || !pages.length) throw new Error('Set VITE_CDN_URL and run yarn build first.')

const html = (await Promise.all(pages.map(page => readFile(page, 'utf8')))).join('\n')
const images = [...new Set(html.match(/https?:\/\/[^\s"'<>\\]+\.(?:webp|jpg)/g))].filter(url =>
  url.startsWith(VITE_CDN_URL)
)
if (!images.length) throw new Error(`No image from ${VITE_CDN_URL} in the build.`)

const results = await Promise.all(
  images.map(async url => {
    const response = await fetch(url, { method: 'HEAD' })
    return {
      url,
      ok: response.ok && response.headers.get('content-type')?.startsWith('image/'),
      status: response.status,
    }
  })
)
const missing = results.filter(({ ok }) => !ok)

missing.forEach(({ url, status }) => console.error(`${status} ${url}`))
console.log(`${images.length - missing.length} of ${images.length} images found`)
process.exitCode = missing.length ? 1 : 0
