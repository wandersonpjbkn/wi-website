import { existsSync } from 'node:fs'

import { readFileSync } from 'node:fs'

import { describe, expect, it } from 'vitest'

import { caseStudies } from '@/data/caseStudies'
import { findProject, nextProject, projects } from '@/data/projects'

describe('projects', () => {
  it('cada projeto tem um endereço próprio', () => {
    expect(new Set(projects.map(({ slug }) => slug)).size).toBe(projects.length)
  })

  it('todo projeto tem rota no Render', () => {
    const routes = readFileSync('render.yaml', 'utf8')
    expect(projects.filter(({ slug }) => !routes.includes(`source: /projetos/${slug}\n`))).toEqual([])
  })

  it('todo projeto tem o caso escrito', () => {
    expect(Object.keys(caseStudies).sort()).toEqual(projects.map(({ slug }) => slug).sort())
  })

  it('toda imagem existe em public/', () => {
    const decisions = Object.values(caseStudies).flatMap(study => study?.decisions ?? [])
    const images = [
      ...projects.flatMap(({ cover }) => cover.images),
      ...decisions.flatMap(({ visual }) => (visual.kind === 'words' ? [] : visual.image)),
    ]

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
