import type { CaseStudy } from '../types/caseStudy'

import { crop, phone } from './projectImages'

// Every fact here has its source listed in docs/CASES.md.
export const caseStudies: Partial<Record<string, CaseStudy>> = {
  'ecos-literarios': {
    role: 'Design e desenvolvimento',
    period: 'Desde março de 2026',
    problem:
      'O acervo nasceu de uma conversa de WhatsApp, é irregular, e quem usa não precisa ser nativo digital. Mesmo assim, o app tinha cinco lugares de navegação, dois filtros diferentes e dois destinos para o mesmo livro.',
    decisions: [
      {
        title: 'O sistema não afirma intenção',
        text: 'A tela dizia “indicado por”, e um membro respondeu “mas eu não indiquei esse livro”. Alguns foram indicados, outros só citados na conversa. O termo virou “mencionado por” no app inteiro.',
        tone: 'lilac',
        visual: {
          kind: 'phone',
          image: phone('ecos-book-phone', 'Página de um livro no celular, com a linha “mencionado por Téo”'),
        },
      },
      {
        title: '“Destaque do clube”, não “Favorito”',
        text: '“Favorito” lembraria a lista de desejos de outros sites. O recurso serve para dizer ao clube que um livro foi uma sensação de leitura.',
        tone: 'pink',
        visual: { kind: 'words', discarded: 'Favorito', chosen: 'Destaque do clube' },
      },
      {
        title: 'Falta de informação é conteúdo',
        text: 'No levantamento, 18 de 87 livros não tinham capa e 23 não tinham número de páginas. Cada campo vazio ganhou um texto próprio, em vez de um espaço em branco.',
        tone: 'yellow',
        visual: {
          kind: 'screen',
          image: crop('ecos-book', 'Ficha de um livro, com “ninguém anotou” no ano e no número de páginas'),
        },
      },
    ],
    result:
      'O app ficou com três destinos, e o catálogo virou uma tela só. Os filtros ficam no endereço: dá para mandar no grupo “terror com menos de 200 páginas” já filtrado. Os links antigos continuam funcionando.',
    hindsight:
      'Uma entrevista mais minuciosa antes de desenhar: que aplicativos o clube já usa, que problemas enfrenta neles e o que espera de um app de leitura.',
    authorship:
      'As decisões acima são minhas, e fui eu que escolhi o que entrou e o que saiu. Os estudos de tela, a especificação e parte do código foram feitos com ajuda de IA.',
  },
}
