import type { Config } from '@react-router/dev/config'

import { projects } from './src/data/projects'

export default {
  appDirectory: 'src',
  ssr: false,
  prerender: ({ getStaticPaths }) => [
    ...getStaticPaths().filter(path => path !== '/*'),
    ...projects.map(project => `/projetos/${project.slug}`),
  ],
} satisfies Config
