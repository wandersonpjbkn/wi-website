import { mkdirSync, readFileSync } from 'node:fs'

import { chromium } from '@playwright/test'
import { loadEnv, runnerImport } from 'vite'

const OUTPUT = 'r2/share'

process.env.VITE_CDN_URL = loadEnv('production', process.cwd()).VITE_CDN_URL

const { projects } = (await runnerImport('./src/data/projects.ts')).module

const dataUrl = (path, type) => `data:${type};base64,${readFileSync(path, 'base64')}`
const font = dataUrl('node_modules/@fontsource-variable/onest/files/onest-latin-wght-normal.woff2', 'font/woff2')
const cover = ({ src }) => `<img src="${src}">`

const page = (background, body) => `
  <style>
    ${readFileSync('src/styles/_tokens.scss', 'utf8')}
    @font-face { font-family: 'Onest Variable'; font-weight: 100 900; src: url(${font}); }
    * { box-sizing: border-box; margin: 0; }
    body { width: 1200px; height: 630px; overflow: hidden; background: ${background}; color: var(--ink);
      font-family: var(--font); letter-spacing: -0.04em; }
    .text { position: absolute; left: 72px; top: 60px; bottom: 60px; width: 460px; display: flex;
      flex-direction: column; justify-content: space-between; }
    .brand { font-size: 36px; font-weight: 700; }
    h1 { font-size: 76px; font-weight: 600; line-height: 1; }
    img { display: block; box-shadow: var(--shadow-screen); }
    .screen img { position: absolute; left: 580px; top: 90px; height: 640px; border-radius: 20px; }
    .phones img { position: absolute; top: 90px; width: 270px; border-radius: 24px; }
    .phones img:nth-child(1) { left: 590px; }
    .phones img:nth-child(2) { left: 890px; }
    .tiles { position: absolute; left: 620px; top: 0; bottom: 0; right: 0; display: grid; }
    .tiles div { position: relative; overflow: hidden; }
    .tiles img { height: auto; position: absolute; left: 60px; top: 36px; width: 640px; border-radius: 14px; }
    .tiles .phones img { top: 36px; width: 180px; left: 60px; }
    .tiles .phones img + img { left: 270px; }
  </style>
  ${body}`

const covers = project =>
  `<div class="${project.cover.kind}">${project.cover.images.slice(0, 2).map(cover).join('')}</div>`
const text = title => `<div class="text"><div class="brand">wi studio</div><h1>${title}</h1></div>`

mkdirSync(OUTPUT, { recursive: true })
const browser = await chromium.launch()
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } })

const draw = async (name, html) => {
  await tab.setContent(html)
  const broken = await tab.evaluate(async () => {
    await document.fonts.ready
    return [...document.images].filter(image => !image.naturalWidth).map(image => image.src)
  })
  if (broken.length) throw new Error(`Missing images: ${broken.join(', ')}`)
  await tab.screenshot({ path: `${OUTPUT}/${name}.jpg`, quality: 86 })
}

for (const project of projects) {
  await draw(project.slug, page(`var(--${project.tone})`, text(project.name) + covers(project)))
}

const tiles = projects.map(
  project => `<div class="${project.cover.kind}" style="background: var(--${project.tone})">
    ${project.cover.images.slice(0, 2).map(cover).join('')}</div>`
)
await draw('home', page('var(--paper)', `${text('Wanderson<br>P Jesus')}<div class="tiles">${tiles.join('')}</div>`))

const icon = readFileSync('public/favicon.svg', 'utf8').replace(/ rx="[^"]*"/, '')
await tab.setViewportSize({ width: 180, height: 180 })
await tab.setContent(`<style>body { margin: 0 } svg { display: block; width: 180px; height: 180px }</style>${icon}`)
await tab.screenshot({ path: 'public/apple-touch-icon.png' })

await browser.close()
