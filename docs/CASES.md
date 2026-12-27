# Casos

Quatro casos, nesta ordem. A ordem segue a força da prova, não a data.

| # | Caso | Rota | Pergunta que responde |
| --- | --- | --- | --- |
| 1 | Ecos Literários | `/projetos/ecos-literarios` | Como você decide com gente real usando? |
| 2 | Purple Comunicação | `/projetos/purple` | Você cuida do que vem depois do lançamento? |
| 3 | Gears | `/projetos/gears` | O que você entrega para um negócio dura? |
| 4 | Storylic | `/projetos/storylic` | E quando as coisas dão errado? |

Este site não é um caso. Quem quiser avaliar o React chega ao código pelo rodapé.

## Estrutura da página

1. **Abertura:** o que é, para quem, papel, período, stack e links.
2. **Problema:** um parágrafo.
3. **Decisões:** duas ou três, cada uma com o que foi descartado e por quê.
4. **Resultado:** o que mudou de fato. Sem medição, o texto descreve a mudança
   e não sugere impacto.
5. **O que eu faria diferente.**
6. **Próximo caso** e contato.

Toda página diz **o que foi meu e o que foi de outra pessoa**. Quando a IA teve
papel relevante, o texto diz isso em uma frase, sem citar ferramenta.

---

## 1 · Ecos Literários

Catálogo de livros de um clube de leitura, nascido de uma conversa de WhatsApp.
Vue 3, TypeScript, Express e MongoDB.

**Problema.** O acervo é irregular e quem usa não precisa ser nativo digital. O
app tinha cinco superfícies de navegação, duas interfaces de filtro e dois
destinos diferentes para o mesmo livro.

**Decisões**

1. **O sistema não afirma intenção.** A tela dizia "indicado por", e um membro
   respondeu "mas eu não indiquei esse livro". O termo virou "mencionado por" no
   produto inteiro.
2. **"Destaque do clube", não "Favorito".** "Favorito" lembraria a lista de
   desejos de outros sites. O recurso serve para dizer ao clube que um livro foi
   uma sensação de leitura.
3. **Falta de informação é conteúdo.** No levantamento, 18 de 87 livros não
   tinham capa e 23 não tinham número de páginas. Cada campo vazio ganhou um
   texto próprio, em vez de um espaço em branco.

**Resultado.** Três destinos e três superfícies de navegação; uma tela de
catálogo, com os filtros no endereço, no lugar de duas.

**Origem dos fatos** (repositório `ecos-literarios`)

| Fato | Onde |
| --- | --- |
| Superfícies, filtros, destinos e rotas | `design/IA.md` |
| "Mencionado por" e a fala do membro | `design/COPY.md` |
| "Destaque do clube", decisão do autor em 2026-10-01 | `design/PLANO.md` |
| Livros sem capa e sem páginas | `design/README.md` |

**Autoria.** A pasta `design/` declara ter sido escrita por agentes de IA e
marca à parte as decisões do autor. As três decisões deste caso são dele: a 2
está marcada na pasta, e a 1 e a 3 foram confirmadas por ele. O caso conta que a
especificação foi escrita com IA.

**Falta**

- Algum efeito observado depois do redesenho, mesmo que um relato.
- Capturas com nomes fictícios: o catálogo mostra nomes de membros do clube.

---

## 2 · Purple Comunicação

Site institucional e blog de uma empresa de comunicação interna e marca
empregadora. Vue 3, TypeScript, Vite, Cloudflare Workers e Render. No ar em
purplecomunicacao.com.br.

**Problema.** O site precisa ser encontrado em busca, dar uma boa prévia quando
um post é compartilhado e receber conteúdo novo sem publicar o site de novo.

**Decisões**

1. **O post não depende do deploy.** Os textos ficam fora do site e são lidos na
   hora. Post novo aparece sem reconstruir nada.
2. **Quebrar com dignidade.** Um Worker prepara título e prévia de cada post para
   buscadores e redes. Se ele falhar, a página normal responde no lugar.
3. **Página de destino não convida a sair.** Contato e Serviços já são o fim do
   caminho, então não mostram chamadas para outros lugares acima da dobra.

**Resultado.** Cada post responde com título e prévia próprios sem executar
JavaScript, conferido em produção em 2026-11-06.

**Origem dos fatos** (repositório `purple-website`)

| Fato | Onde |
| --- | --- |
| Posts em tempo real e falha que cai na origem | `src/docs/ARCHITECTURE.md`, `workers/blog/README.md` |
| Regra das páginas de destino, decisão do dono em 2026-07-09 | `src/docs/CONVENTIONS.md` |
| Conferência em produção | `src/docs/PROJECT_STATE.md` |

**Autoria.** O autor é cofundador da empresa, e o caso diz isso: não é trabalho
para cliente. O histórico do repositório registra commits feitos com IA.

**Falta**

- Quem tomou as decisões 1 e 2.
- Pendências do próprio site que um visitante atento nota: logo provisório, um
  número sem fonte no topo da Home e a Home servida sem posts a quem não executa
  JavaScript. As três constam em `src/docs/PROJECT_STATE.md` da Purple.

---

## 3 · Gears

Redesenho de um e-commerce de equipamentos funcionais. WordPress, WooCommerce,
ACF e SCSS. Realizado no Grupo Thutor, entre 2019 e 2021.

**Problema.** Transformar o layout de um designer em uma loja completa e deixar
o time operá-la sem depender de desenvolvimento.

**Decisões**

1. **Projetar os estados que o layout não previa:** hover, produto sem estoque,
   celular e desktop.
2. **Dar autonomia ao time:** painéis em ACF para carrossel, grades da home,
   destaques e páginas de categoria, produto, conta e checkout.
3. **Escrever um framework SCSS próprio** para o projeto. Dele saiu depois uma
   versão agnóstica do tema, com código aberto.

**Resultado.** A versão do autor segue no ar em gears.com.br.

**Origem dos fatos:** currículo e relato do autor. A versão agnóstica está no repositório
`wordpress-theme-builder`.

**Autoria.** O layout é do designer do time interno da Thutor/Gears à época, e o
caso dá esse crédito. O código do redesenho é do autor.

**Falta**

- Medições do Lighthouse da época. Sem elas, o texto não cita desempenho.

---

## 4 · Storylic

Jogo de contar histórias com cartas, em tempo real, jogado com o grupo no mesmo
lugar e cada pessoa no próprio celular. Vue 3, TypeScript, Pinia e Socket.io.

**Problema.** Na primeira partida com o grupo, a conexão caiu e o jogo não
continuou: foi preciso parar e passar para outro jogo, que já estava preparado
como reserva. O Wi-Fi do lugar oscila, as pessoas minimizam o app e, quando o
jogador da vez caía, a sala inteira congelava.

**Decisões**

1. **O servidor é a autoridade do turno.** O celular só mostra o estado, então a
   partida não depende do aparelho de ninguém.
2. **Cair não é punição.** A vaga fica reservada por 60 segundos, e quem volta
   retoma a posição na ordem de turnos.
3. **A espera diz o que está acontecendo.** "Acordando o servidor" e "Sem
   conexão de rede" substituíram um ponto vermelho.

**Resultado.** A rotação pula quem está offline e o cronômetro continua certo
quando a pessoa volta ao app. A interface passou por uma revisão de
acessibilidade guiada pela WCAG 2.2 AA.

**Origem dos fatos** (repositório `storylic`): `src/docs/UX_REVIEW.md`,
`src/docs/ARCHITECTURE.md`, `src/docs/PROJECT_STATE.md`. A primeira partida
e a publicação a partir de `develop`, que tem as proteções contra queda, são
relato do autor. No servidor (`storylic-api`), a vaga reservada e o avanço do
turno estão em `src/handlers/rejoinGame.ts` e `src/utils/turns.ts`.

**Autoria.** O histórico do repositório registra commits feitos com IA na
reconexão, nos testes e na acessibilidade.

**Falta**

- Uma partida real com a versão atual. Até lá, o texto diz o que foi construído
  para a queda, e não que o problema acabou.
- Teste com leitor de tela em aparelho. Os docs dizem que ainda não foi feito,
  então o site não afirma conformidade com a WCAG.
