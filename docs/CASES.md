# Casos

Quatro casos, nesta ordem. A ordem segue a força da prova, não a data.

| # | Caso | Rota | Pergunta que responde |
| --- | --- | --- | --- |
| 1 | Ecos Literários | `/projetos/ecos-literarios` | Como você decide com gente real usando? |
| 2 | Gears | `/projetos/gears` | Você entrega para cliente e o trabalho dura? |
| 3 | Storylic | `/projetos/storylic` | E quando as coisas dão errado? |
| 4 | wi studio | `/projetos/wi-studio` | Você consegue trabalhar em React? |

A Purple Comunicação fica como link no Sobre e como termo de comparação no
caso 4.

## Estrutura da página

1. **Abertura:** o que é, para quem, papel, período, stack e links.
2. **Problema:** um parágrafo.
3. **Decisões:** duas ou três, cada uma com o que foi descartado e por quê.
4. **Resultado:** o que mudou de fato. Sem medição, o texto descreve a mudança
   e não sugere impacto.
5. **O que eu faria diferente.**
6. **Próximo caso** e contato.

Toda página diz **o que foi meu, o que foi de outra pessoa e onde houve IA**.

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

## 2 · Gears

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

**Resultado.** O site segue no ar em gears.com.br.

**Origem dos fatos:** currículo e relato do autor. A versão agnóstica está no repositório
`wordpress-theme-builder`.

**Autoria.** O layout é do designer do time interno da Thutor/Gears à época, e o
caso dá esse crédito. O código do redesenho é do autor.

**Falta**

- Medições do Lighthouse da época. Sem elas, o texto não cita desempenho.

---

## 3 · Storylic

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
`src/docs/ARCHITECTURE.md`, `src/docs/PROJECT_STATE.md`. A primeira partida é
relato do autor. No servidor (`storylic-api`), a vaga reservada e o avanço do
turno estão em `src/handlers/rejoinGame.ts` e `src/utils/turns.ts`.

**Autoria.** O histórico do repositório registra commits feitos com IA na
reconexão, nos testes e na acessibilidade.

**Falta**

- Confirmar qual branch está publicada: as proteções contra queda estão em
  `develop` e não em `master`, no app e no servidor.
- Uma partida real com a versão atual. Até lá, o texto diz o que foi construído
  para a queda, e não que o problema acabou.
- Teste com leitor de tela em aparelho. Os docs dizem que ainda não foi feito,
  então o site não afirma conformidade com a WCAG.

---

## 4 · wi studio

Este site. React, React Router, TypeScript e SCSS Modules.

**Problema.** Mostrar a transição de Vue para React com algo que possa ser lido,
e não só afirmado.

**Decisões previstas**

1. React Router com pré-renderização, no lugar de scripts próprios.
2. O que deixou de existir na mudança de Vue para React, e não só o equivalente
   de cada peça.
3. Aberta: sai do que a implementação ensinar.

**Falta:** tudo que depende do código. O texto é escrito depois da fatia 3, com
os arquivos reais dos dois projetos lado a lado.
