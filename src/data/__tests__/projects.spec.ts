import { readFileSync } from 'node:fs'

import { describe, expect, it } from 'vitest'

import { caseStudies } from '@/data/caseStudies'
import { findProject, nextProject, projects } from '@/data/projects'
import routes from '@/routes'

describe('projects', () => {
  it('cada projeto tem um endereço próprio', () => {
    expect(new Set(projects.map(({ slug }) => slug)).size).toBe(projects.length)
  })

  it('cada página tem no Render a regra que abre o próprio HTML', () => {
    const fixedPages = routes.flatMap(({ path }) => (path && !/[:*]/.test(path) ? `/${path}` : []))
    const pages = [...fixedPages, ...projects.map(({ slug }) => `/projetos/${slug}`)]
    const rules = [...readFileSync('render.yaml', 'utf8').matchAll(/source: (.+)\n\s+destination: (.+)/g)]

    expect(rules.map(([, source, destination]) => [source, destination])).toEqual(
      pages.map(page => [page, `${page}/index.html`])
    )
  })

  it('todo projeto tem o caso escrito', () => {
    expect(Object.keys(caseStudies).sort()).toEqual(projects.map(({ slug }) => slug).sort())
  })

  it('toda imagem de projeto vem da CDN', () => {
    const decisions = Object.values(caseStudies).flatMap(study => study?.decisions ?? [])
    const images = [
      ...projects.flatMap(({ cover }) => cover.images),
      ...decisions.flatMap(({ visual }) => (visual.kind === 'words' ? [] : visual.image)),
    ]

    expect(images.filter(({ src }) => !/^https:\/\/cdn\.example\.com\/projects\/[a-z-]+\.webp$/.test(src))).toEqual([])
  })

  it('endereço desconhecido não encontra projeto', () => {
    expect(findProject('nao-existe')).toBeUndefined()
  })

  it('depois do último projeto não há próximo', () => {
    expect(nextProject('ecos-literarios')?.slug).toBe('purple')
    expect(nextProject('storylic')).toBeUndefined()
  })
})
