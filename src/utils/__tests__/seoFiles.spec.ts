import { describe, expect, it } from 'vitest'

import { robots, sitemap } from '@/utils/seoFiles'

describe('arquivos para buscadores', () => {
  it('o sitemap lista cada página sem barra no fim, igual ao endereço canônico', () => {
    const xml = sitemap(['index.html', 'projetos/purple/index.html', 'sobre/index.html'], 'https://example.com')

    expect(xml.match(/(?<=<loc>).*(?=<\/loc>)/g)).toEqual([
      'https://example.com',
      'https://example.com/projetos/purple',
      'https://example.com/sobre',
    ])
  })

  it('o robots libera a leitura e aponta o sitemap', () => {
    expect(robots('https://example.com')).toBe('User-agent: *\nAllow: /\n\nSitemap: https://example.com/sitemap.xml\n')
  })
})
