import { describe, expect, it } from 'vitest'

import { pageMeta } from '@/utils/pageMeta'

const canonical = (path: string) =>
  pageMeta({ title: 'Sobre', description: 'Descrição', path, image: 'home' }).find(
    tag => 'rel' in tag && tag.rel === 'canonical'
  )

describe('pageMeta', () => {
  it('assina o título com o nome do site', () => {
    expect(pageMeta({ title: 'Sobre', description: 'Descrição', path: '/sobre', image: 'home' })).toContainEqual({
      title: 'Sobre · wi studio',
    })
  })

  it('a imagem de compartilhamento vem da CDN', () => {
    expect(pageMeta({ title: 'Sobre', description: 'Descrição', path: '/sobre', image: 'home' })).toContainEqual({
      property: 'og:image',
      content: 'https://cdn.example.com/share/home.jpg',
    })
  })

  it('o endereço canônico não termina em barra', () => {
    expect(canonical('/sobre/')).toHaveProperty('href', 'https://example.com/sobre')
    expect(canonical('/')).toHaveProperty('href', 'https://example.com')
  })
})
