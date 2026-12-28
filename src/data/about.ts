import type { ProjectImage } from '@/types/project'
import { cdnAsset } from '@/utils/cdnAsset'

const photo = (file: string, alt: string, width = 960, height = 1200): ProjectImage => ({
  src: cdnAsset(`sections/${file}.webp`),
  alt,
  width,
  height,
})

export const portrait = photo('portrait', 'Wanderson, de óculos e com fones no pescoço, olha para a câmera')

export const offScreenPhotos = [
  photo('running', 'Wanderson corre em uma avenida arborizada'),
  photo('origami', 'Buquê de flores de origami, do tamanho de uma mão'),
  photo('skates', 'Patins brancos ao lado de um capacete azul-esverdeado'),
  photo('concert', 'Palco iluminado visto do meio da plateia'),
  photo('event', 'Wanderson, de crachá, na equipe de um evento de anime'),
]

export const clubPhoto = photo(
  'club',
  'Wanderson e o clube de leitura, com livros nas mãos. Os outros rostos estão borrados',
  1160,
  864
)

export const principles = [
  {
    title: 'Pergunto antes de desenhar.',
    text: 'O pedido costuma chegar com a solução pronta. Vale conferir se o problema é aquele mesmo.',
  },
  {
    title: 'Escrevo o que a tela diz.',
    text: '“Erro ao processar a solicitação” nunca ajudou ninguém.',
  },
  {
    title: 'Deixo o repetitivo para as ferramentas.',
    text: 'As inteligentes agilizam a entrega. Decidir e revisar continua comigo.',
  },
]

export const career = [
  { period: '2021 – hoje', company: 'Prata Digital', role: 'Front-end e UX Engineer' },
  { period: '2022 – 2023', company: 'Panda Video', role: 'Front-end' },
  { period: '2019 – 2021', company: 'Grupo Thutor', role: 'Front-end' },
  { period: '2015 – 2019', company: 'Perfect Image', role: 'Webmaster' },
]
