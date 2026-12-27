import type { Project } from '../types/project'

import { phone, screen } from './projectImages'

// The order is the order on the page: see docs/CASES.md.
export const projects: Project[] = [
  {
    slug: 'ecos-literarios',
    name: 'Ecos Literários',
    summary: 'O catálogo de um clube de leitura, redesenhado depois de um “mas eu não indiquei esse livro”.',
    stack: ['Vue 3', 'Express', 'MongoDB'],
    tone: 'blue',
    link: { url: 'https://ecos-catalogo.onrender.com', label: 'Abrir o Ecos', nofollow: true },
    cover: {
      kind: 'screen',
      images: [
        screen('ecos-catalog', 'Catálogo do Ecos Literários: os livros sem capa mostram o título no lugar dela'),
      ],
      note: 'O acervo e os nomes desta tela são de exemplo.',
    },
  },
  {
    slug: 'purple',
    name: 'Purple Comunicação',
    summary:
      'O site e o blog da empresa que ajudei a fundar. Post novo entra no ar sem esperar por um deploy, nem por mim.',
    stack: ['Vue 3', 'Cloudflare Workers'],
    tone: 'lilac',
    link: { url: 'https://purplecomunicacao.com.br', label: 'Abrir o site da Purple' },
    cover: {
      kind: 'screen',
      images: [screen('purple-services', 'Página de serviços do site da Purple Comunicação')],
    },
  },
  {
    slug: 'storylic',
    name: 'Storylic',
    summary:
      'Um jogo de contar histórias. Na primeira partida a conexão caiu, e a história ficou sem final. Agora o jogo espera quem cai.',
    stack: ['Vue 3', 'Socket.io'],
    tone: 'pink',
    link: {
      url: 'https://storylic.onrender.com',
      label: 'Abrir o Storylic',
      note: 'O servidor é gratuito e pode levar cerca de um minuto para acordar.',
    },
    cover: {
      kind: 'phones',
      images: [
        phone('storylic-lobby', 'Sala do Storylic com três jogadores e a ordem dos turnos'),
        phone('storylic-hand', 'Jogadora do Storylic montando a mão de cartas'),
        phone('storylic-waiting', 'Jogador do Storylic esperando a vez'),
      ],
      note: 'Os nomes destas telas são de exemplo.',
    },
  },
]

export const findProject = (slug?: string) => projects.find(project => project.slug === slug)

export const nextProject = (slug: string) => {
  const index = projects.findIndex(project => project.slug === slug)
  return projects[(index + 1) % projects.length]!
}
