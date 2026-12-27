import { existsSync } from 'node:fs'

import { describe, expect, it } from 'vitest'

import { findProject, nextProject, projects } from '@/data/projects'

describe('projects', () => {
  it('cada projeto tem um endereço próprio', () => {
    expect(new Set(projects.map(({ slug }) => slug)).size).toBe(projects.length)
  })

  it('toda imagem de capa existe em public/', () => {
    const images = projects.flatMap(({ cover }) => cover.images)

    expect(images.filter(({ src }) => !existsSync(`public${src}`))).toEqual([])
  })

  it('endereço desconhecido não encontra projeto', () => {
    expect(findProject('nao-existe')).toBeUndefined()
  })

  it('depois do último projeto vem o primeiro', () => {
    expect(nextProject('ecos-literarios').slug).toBe('purple')
    expect(nextProject('storylic').slug).toBe('ecos-literarios')
  })
})
