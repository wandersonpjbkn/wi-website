import type { MetaDescriptor } from 'react-router'

import { DEFAULT_SITE_URL, SITE_NAME } from '@/data/site'
import { cdnAsset } from '@/utils/cdnAsset'

const SITE_URL = import.meta.env.VITE_SITE_URL ?? DEFAULT_SITE_URL

interface PageMetaOptions {
  title: string
  description: string
  path: string
  image: string
}

export const pageMeta = ({ title, description, path, image }: PageMetaOptions): MetaDescriptor[] => {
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
    { property: 'og:image', content: cdnAsset(`share/${image}.jpg`) },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: fullTitle },
    { name: 'twitter:card', content: 'summary_large_image' },
  ]
}
