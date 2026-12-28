import type { CaseStudy } from '../types/caseStudy'

import { blogMessage, bookFacts, phone, phoneMessage } from './projectImages'

export const caseStudies: Partial<Record<string, CaseStudy>> = {
  'ecos-literarios': {
    role: 'Design e desenvolvimento',
    period: 'Desde março de 2026',
    problem:
      'O catálogo reúne os livros citados no grupo de WhatsApp do clube, com mais controle e filtros do que uma planilha daria. Mas a primeira versão tinha cinco lugares de navegação, dois filtros diferentes e dois destinos para o mesmo livro, para um público que não precisa ser nativo digital.',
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
        text: '“Favorito” lembraria a lista de desejos de outros sites. O recurso serve para destacar qual leitura foi marcante para o clube como um todo.',
        tone: 'pink',
        visual: { kind: 'words', discarded: 'Favorito', chosen: 'Destaque do clube' },
      },
      {
        title: 'Falta de informação é conteúdo',
        text: 'No levantamento, 18 de 87 livros não tinham capa e 23 não tinham número de páginas. Cada campo vazio ganhou um texto próprio, em vez de um espaço em branco.',
        tone: 'yellow',
        visual: {
          kind: 'screen',
          image: bookFacts('ecos-book', 'Ficha de um livro, com “ninguém anotou” no ano e no número de páginas'),
        },
      },
    ],
    result:
      'O app ficou com três destinos, e o catálogo virou uma tela só. Os filtros ficam no endereço, e uma seleção como “terror com menos de 200 páginas” pode ser enviada ao grupo. Cada pessoa também marca seus favoritos, o que quer ler e o que já leu, e o uso do dia a dia rende conquistas. Os links antigos continuam funcionando.',
    lookingBack: {
      title: 'O que eu faria diferente',
      text: 'Uma entrevista mais minuciosa antes de desenhar: que aplicativos o clube já usa, que problemas enfrenta neles e o que espera de um app de leitura.',
    },
  },

  purple: {
    role: 'Design e desenvolvimento',
    period: 'Desde março de 2026',
    problem:
      'A empresa não tinha site. O primeiro foi ao ar de uma vez, e os ajustes vieram com o tempo: post compartilhado chegava sem prévia, e o Google Search Console reclamava da indexação e do conteúdo.',
    decisions: [
      {
        title: 'Página de destino não convida a sair',
        text: 'Contato e Serviços já são o fim do caminho. Por isso a abertura de Serviços tem um botão só, o de conversar, e nenhuma chamada para outro lugar.',
        tone: 'pink',
        visual: {
          kind: 'phone',
          image: phone(
            'purple-services-phone',
            'Abertura da página de serviços no celular, com um único botão: “Falar com uma consultora”'
          ),
        },
      },
      {
        title: 'Post novo não espera o site',
        text: 'Os textos ficam fora do site e são lidos na hora. Quem escreve publica, e o post aparece sem reconstruir nada.',
        tone: 'blue',
        visual: { kind: 'words', discarded: 'Publicar o site a cada post', chosen: 'Ler o post na hora' },
      },
      {
        title: 'Quebrar com dignidade',
        text: 'Um serviço à parte prepara o título e a prévia de cada post para buscadores e redes. Se ele falhar, a página normal responde no lugar. E, se os posts não vierem, a tela diz isso e oferece outro caminho.',
        tone: 'yellow',
        visual: {
          kind: 'screen',
          image: blogMessage(
            'purple-blog-failure',
            'Blog da Purple sem os posts, com o aviso “Não conseguimos carregar os posts do blog no momento” e o botão “Conhecer os serviços”'
          ),
        },
      },
    ],
    result:
      'Cada post chega a buscadores e redes com título e prévia próprios, e entra no ar sem publicar o site de novo.',
    lookingBack: {
      title: 'O próximo passo',
      text: 'Os ajustes até aqui partiram de poucos sinais: revisores automáticos, Search Console e Analytics. Quero levar o site a mais gente, para ter dados que respondam perguntas como “este botão, neste lugar, ajuda ou atrapalha?” e “em que ponto do caminho as pessoas desistem?”.',
    },
  },
  storylic: {
    role: 'Design e desenvolvimento',
    period: 'Desde outubro de 2025',
    problem:
      'Criei o jogo para um encontro do clube de leitura. Cada pessoa escolhe suas cartas contra o relógio e improvisa com elas um trecho da história, também com tempo contado. Na estreia, o Wi-Fi do lugar era fraco e o 4G oscilava. Quem perdia a conexão era praticamente expulso da rodada, e o encontro seguiu com um jogo reserva.',
    decisions: [
      {
        title: 'O servidor manda no turno',
        text: 'O celular só mostra em que pé está a partida. Assim, o jogo não depende do aparelho de ninguém, nem do de quem está na vez.',
        tone: 'lilac',
        visual: { kind: 'phone', image: phone('storylic-waiting', 'Celular de Téo, que espera enquanto Marina joga') },
      },
      {
        title: 'Cair não é punição',
        text: 'A vaga fica reservada por 60 segundos, e o app tenta voltar sozinho. Quem volta a tempo retoma o lugar na ordem de turnos.',
        tone: 'blue',
        visual: {
          kind: 'phone',
          image: phoneMessage(
            'storylic-offline',
            'Aviso “Sem conexão de rede. Verifique o Wi-Fi ou os dados móveis. Reconectando sozinho”'
          ),
        },
      },
      {
        title: 'A espera diz o que está acontecendo',
        text: 'Antes, um ponto vermelho avisava que algo ia mal, e cada um que adivinhasse o quê. Agora a tela diz se o problema é a rede ou se o servidor ainda está acordando.',
        tone: 'yellow',
        visual: {
          kind: 'phone',
          image: phoneMessage(
            'storylic-waking',
            'Aviso “Acordando o servidor. No primeiro acesso o servidor gratuito pode levar até 1 minuto para ligar”'
          ),
        },
      },
    ],
    result:
      'O turno pula quem está sem conexão, e o cronômetro continua certo quando a pessoa volta ao app. A interface também passou por uma revisão de acessibilidade.',
    lookingBack: {
      title: 'O que eu faria diferente',
      text: 'Testaria com usuários e ajustaria o layout e o uso a partir do que eles dissessem. Já houve outras partidas, mas bem controladas. Falta ver o jogo numa mesa sem roteiro.',
    },
  },
}
