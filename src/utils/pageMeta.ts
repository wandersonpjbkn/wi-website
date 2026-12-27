import type { MetaDescriptor } from 'react-router'

const SITE_NAME = 'wi studio'
const SITE_URL = import.meta.env.VITE_SITE_URL ?? 'https://wistudio.com.br'

interface PageMetaOptions {
  title: string
  description: string
  path: string
}

export const pageMeta = ({ title, description, path }: PageMetaOptions): MetaDescriptor[] => {
  const fullTitle = `${title} · ${SITE_NAME}`
  const url = `${SITE_URL}${path === '/' ? '' : path.replace(/\/$/, '')}`

  return [
    { title: fullTitle },
    { name: 'description', content: description },
    { tagName: 'link', rel: 'canonical', href: url },
    { property: 'og:title', content: fullTitle },
    { property: 'og:description', content: description },
    { property: 'og:url', content: url },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: SITE_NAME },
    { property: 'og:locale', content: 'pt_BR' },
  ]
}
