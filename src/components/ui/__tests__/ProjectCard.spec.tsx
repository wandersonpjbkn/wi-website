import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'

import { ProjectCard } from '@/components/ui/ProjectCard'
import type { Project } from '@/types/project'

const project: Project = {
  slug: 'exemplo',
  name: 'Exemplo',
  summary: 'Resumo do projeto.',
  stack: ['Vue 3', 'Express'],
  tone: 'blue',
  cover: { kind: 'screen', images: [{ src: '/a.webp', alt: 'Tela inicial', width: 16, height: 10 }] },
}

const renderCard = () =>
  render(
    <MemoryRouter>
      <ProjectCard project={project} />
    </MemoryRouter>
  )

describe('ProjectCard', () => {
  it('o nome do projeto é o link para o caso', () => {
    renderCard()

    expect(screen.getByRole('link', { name: 'Exemplo' })).toHaveAttribute('href', '/projetos/exemplo')
  })

  it('mostra o resumo e a stack', () => {
    renderCard()

    expect(screen.getByText('Resumo do projeto.')).toBeInTheDocument()
    expect(screen.getByText('Vue 3 · Express')).toBeInTheDocument()
  })

  it('mostra a tela com a descrição dela', () => {
    renderCard()

    expect(screen.getByRole('img', { name: 'Tela inicial' })).toBeInTheDocument()
  })
})
