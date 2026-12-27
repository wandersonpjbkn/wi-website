import { copyFile, glob, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

import type { Config } from '@react-router/dev/config'

import { projects } from './src/data/projects'
import { DEFAULT_SITE_URL } from './src/data/site'
import { robots, sitemap } from './src/utils/seoFiles'

export default {
  appDirectory: 'src',
  ssr: false,
  prerender: ({ getStaticPaths }) => [
    ...getStaticPaths().filter(path => path !== '/*'),
    ...projects.map(project => `/projetos/${project.slug}`),
  ],
  async buildEnd({ reactRouterConfig, viteConfig }) {
    const client = join(reactRouterConfig.buildDirectory, 'client')
    const siteUrl: string = viteConfig.env.VITE_SITE_URL ?? DEFAULT_SITE_URL
    const pages = await Array.fromAsync(glob('**/index.html', { cwd: client }))

    await writeFile(join(client, 'sitemap.xml'), sitemap(pages, siteUrl))
    await writeFile(join(client, 'robots.txt'), robots(siteUrl))
    // Render answers an unknown address with this file and status 404.
    await copyFile(join(client, '__spa-fallback.html'), join(client, '404.html'))
  },
} satisfies Config
