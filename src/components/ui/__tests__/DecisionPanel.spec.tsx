import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { DecisionPanel } from '@/components/ui/DecisionPanel'

const base = { title: 'Decisão', text: 'Motivo.', tone: 'pink' } as const

describe('DecisionPanel', () => {
  it('com palavras, diz qual foi descartada e qual foi escolhida', () => {
    render(<DecisionPanel decision={{ ...base, visual: { kind: 'words', discarded: 'Antiga', chosen: 'Nova' } }} />)

    expect(screen.getByText('Descartado').nextElementSibling).toHaveTextContent('Antiga')
    expect(screen.getByText('Escolhido').nextElementSibling).toHaveTextContent('Nova')
  })

  it('com imagem, mostra a tela com a descrição dela', () => {
    const image = { src: '/a.webp', alt: 'Tela do livro', width: 640, height: 1280 }
    render(<DecisionPanel decision={{ ...base, visual: { kind: 'phone', image } }} />)

    expect(screen.getByRole('img', { name: 'Tela do livro' })).toBeInTheDocument()
  })
})
