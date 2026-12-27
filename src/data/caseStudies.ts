import type { CaseStudy } from '../types/caseStudy'

import { blogMessage, bookFacts, phone, phoneMessage } from './projectImages'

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
          image: bookFacts('ecos-book', 'Ficha de um livro, com “ninguém anotou” no ano e no número de páginas'),
        },
      },
    ],
    result:
      'O app ficou com três destinos, e o catálogo virou uma tela só. Os filtros ficam no endereço: dá para mandar no grupo “terror com menos de 200 páginas” já filtrado. Os links antigos continuam funcionando.',
    lookingBack: {
      title: 'O que eu faria diferente',
      text: 'Uma entrevista mais minuciosa antes de desenhar: que aplicativos o clube já usa, que problemas enfrenta neles e o que espera de um app de leitura.',
    },
    authorship:
      'As decisões acima são minhas, e fui eu que escolhi o que entrou e o que saiu. Os estudos de tela, a especificação e parte do código foram feitos com ajuda de IA.',
  },

  purple: {
    role: 'Design e desenvolvimento',
    period: 'Desde março de 2026',
    problem:
      'O site precisa ser encontrado em busca, dar uma boa prévia quando um post é compartilhado e receber conteúdo novo sem que alguém publique o site inteiro de novo.',
    decisions: [
      {
        title: 'O post não depende do deploy',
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
    ],
    result:
      'Cada post chega a buscadores e redes com título e prévia próprios. Desde que foi publicado, o site já recebeu correções de indexação, de prévia, de geração das páginas e do blog.',
    lookingBack: {
      title: 'O próximo passo',
      text: 'As correções até aqui partiram de uma amostra pequena: alertas de revisores automáticos e ferramentas como Search Console e Analytics. Quero levar o site a mais gente, para ter dados que respondam perguntas como “este botão, neste lugar, ajuda ou atrapalha?” e “em que ponto do caminho as pessoas desistem?”.',
    },
    authorship:
      'Sou cofundador da Purple, então este não é um trabalho para cliente. As decisões acima são minhas, e parte do código foi feita com ajuda de IA.',
  },
  storylic: {
    role: 'Design e desenvolvimento',
    period: 'Desde outubro de 2025',
    problem:
      'Na primeira partida com o grupo, a conexão caiu e o jogo não continuou. Tivemos que passar para outro, que já estava preparado como reserva. O Wi-Fi do lugar oscila, as pessoas minimizam o app e, quando caía o jogador da vez, a sala inteira congelava.',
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
    authorship:
      'O desenho, o jogo e o servidor são meus. Parte da reconexão, dos testes e da acessibilidade foi feita com ajuda de IA.',
  },
}
