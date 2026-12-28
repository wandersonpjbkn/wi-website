# Textos

Rascunho da Home, do Sobre e das partes comuns. Os textos das páginas de caso
ficam em [`src/data/caseStudies.ts`](../src/data/caseStudies.ts), com os fatos e as
origens em [`CASES`](CASES.md).

## Onde cada texto mora

O site lê o código, não este doc. Para mudar uma frase, edite o arquivo:

| Texto | Arquivo |
| --- | --- |
| Home: título, apresentação e chamada para o Sobre | `src/pages/HomePage.tsx` |
| Sobre: história | `src/pages/AboutPage.tsx` |
| Sobre: "Como trabalho" e trajetória | `src/data/about.ts` |
| Projetos: nome, resumo, botão e aviso | `src/data/projects.ts` |
| Casos: problema, decisões, resultado e autoria | `src/data/caseStudies.ts` |
| Contato | `src/components/sections/ContactSection.tsx` |
| Menu, rodapé e aviso de cookies | `src/components/layout/` |
| Privacidade | `src/pages/PrivacyPage.tsx` |
| Página não encontrada | `src/pages/NotFoundPage.tsx` |

Título e descrição que aparecem na busca ficam em `meta`, no topo de cada página.

## Voz

- Primeira pessoa do singular, frases curtas, português direto.
- **Humor leve, vindo de situação real do ofício.** No máximo um por bloco, nunca
  à custa de cliente ou usuário, e nunca em botão, erro ou contato.
- **Termo de área só entra quando a frase perde sentido sem ele.** "Produto",
  "front-end" e "UX" não são enfeite nem palavra-chave.
- Fato antes de adjetivo. Sem "apaixonado por", "soluções" ou "inovador".
- O rótulo do botão diz o que acontece.
- Ferramenta não é assunto. A stack aparece na ficha de cada projeto.

---

## Partes comuns

**Menu:** wi studio · Projetos · Sobre · **Copiar e-mail**

Depois do clique, o botão mostra **E-mail copiado** por alguns segundos, e a
mudança é anunciada a leitores de tela. Se o navegador não deixar copiar, o
botão mostra **Não copiou**, e o endereço aparece na base da tela, já em foco, com
**Copie por aqui:** e **Fechar**. A seção de contato fecha todas as páginas, e o link dela abre o e-mail com o endereço,
que vem de variável de ambiente e não é escrito no repositório.

No celular, o botão do topo vira um ícone de e-mail, e na seção de contato quem copia é
um ícone ao lado do endereço. Os dois mostram um sinal de confirmação ao copiar.

**Rodapé**

> wi studio · web idea studio
> CNPJ 44.669.574/0001-22 · Santa Bárbara d'Oeste, SP
> LinkedIn · GitHub · Privacidade · Preferências de cookies · Feito em React

**Aviso de cookies**

> Posso usar cookies de análise? Eles me mostram como o site é usado, e ele funciona
> igual sem eles. [Saiba mais]
>
> [Recusar] [Aceitar]

Os dois botões têm o mesmo peso. "Preferências de cookies" abre o aviso de novo.

**Página não encontrada**

> **Esta página não existe.**
> O endereço pode ter mudado ou vindo incompleto.
> [Ver projetos]

---

## Home

### Abertura

> # Desenvolvo interfaces de produto, do diagnóstico ao código.
>
> Sou Wanderson P Jesus. Trabalho com web desde 2015 e tenho um carinho especial
> pelas telas que ninguém põe no portfólio: o erro, a lista vazia, o Wi-Fi que
> caiu.
>
> [Ver projetos] [Copiar e-mail]

### Projetos

> ## Projetos *(título só para leitor de tela)*
>
> **Ecos Literários**
> O catálogo de um clube de leitura, redesenhado depois de um "mas eu não
> indiquei esse livro".
> Vue 3 · Express · MongoDB
>
> **Purple Comunicação**
> O site e o blog da empresa que ajudei a fundar. Post novo entra no ar sem
> esperar por uma nova versão do site, nem por mim.
> Vue 3 · Cloudflare Workers
>
> **Storylic**
> Um jogo de contar histórias. Na primeira partida a conexão caiu, e a história
> ficou sem final. Agora o jogo espera quem cai.
> Vue 3 · Socket.io

O card inteiro é um link. No fim de cada caso, **Próximo projeto** leva ao seguinte, e
o último leva ao Sobre, com **Mais sobre mim**. O link para o produto no ar usa só o
nome do projeto, com o ícone de link externo. A capa mostra uma tela do produto, sem moldura de
aparelho.

### Sobre, em resumo

> ## Por trás das telas
>
> De formação em tecnologia e psicologia a corridas, estudos sobre design e origamis.
>
> [Mais sobre mim]

### Contato

> ## Tem um projeto?
>
> Me conte o que é e em que ponto está.
>
> [Envie para o meu e-mail], com um ícone que copia o endereço
>
> OU
>
> [Conversar no WhatsApp] [LinkedIn]

O WhatsApp abre com a mensagem pronta: "Olá, Wanderson! Vi o seu portfólio e quero
conversar."

---

## Sobre

> # Sou Wanderson P Jesus.
>
> Comecei em 2015, cuidando de sites, hospedagens e do que mais aparecesse. De lá
> para cá passei por lojas virtuais, uma plataforma de vídeo e uma fintech.
>
> Mais de uma vez fui o único front-end do time, sem designer por perto. Nessas
> horas alguém precisa decidir o que a tela mostra quando não há nada para
> mostrar. Fui essa pessoa tantas vezes que peguei gosto.
>
> No meio do caminho me formei em Psicologia e fiz um MBA em UX Research. As duas
> formações me deixaram mais desconfiado de respostas rápidas, principalmente das minhas.
>
> Sigo estudando o que há de novo em design e tecnologia no Nielsen Norman Group,
> no daily.dev e em outros canais.
>
> ## Como trabalho
>
> **Pergunto antes de desenhar.** O pedido costuma chegar com a solução pronta.
> Vale conferir se o problema é aquele mesmo.
>
> **Escrevo o que a tela diz.** "Erro ao processar a solicitação" nunca ajudou
> ninguém.
>
> **Deixo o repetitivo para as ferramentas.** As inteligentes agilizam a entrega.
> Decidir e revisar continua comigo.
>
> ## Por onde passei
>
> | Período | Onde | O quê |
> | --- | --- | --- |
> | 2021 – hoje | Prata Digital | Front-end e UX Engineer |
> | 2022 – 2023 | Panda Video | Front-end |
> | 2019 – 2021 | Grupo Thutor | Front-end |
> | 2015 – 2019 | Perfect Image | Webmaster |
>
> ## Fora da tela
>
> Corro, me arrisco nos patins, vou a shows e museus e trabalho em eventos da
> região. Também faço origamis, principalmente de flores.
>
> ## De volta à tela
>
> Também ajudei a fundar um clube de leitura e fiz o catálogo dele. Nos livros, a
> tela dizia: *indicado por* / "mas eu não indiquei esse livro"
>
> A resposta veio de um membro. No app inteiro, a palavra virou "mencionado por".
>
> [Ver o caso do Ecos]
>
> [Baixar currículo em PDF]

A formação não tem seção própria: está no texto, e os detalhes ficam no
currículo.

---

## Título e descrição para busca

Aqui a profissão aparece por extenso, porque é o que alguém digita.

| Página | Título | Descrição |
| --- | --- | --- |
| Home | Wanderson P Jesus, desenvolvedor front-end · wi studio | Portfólio de Wanderson P Jesus, desenvolvedor front-end formado em Psicologia. |
| Sobre | Sobre · wi studio | Quem é Wanderson P Jesus, como trabalha e por onde passou desde 2015. |
| Privacidade | Privacidade · wi studio | O que este site registra, por quanto tempo e como mudar a sua escolha sobre cookies. |
