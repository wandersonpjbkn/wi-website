# Design

A direção é a **Vitrine**: fundo branco, telas grandes dos projetos e um tom
pastel por projeto. A escolha foi feita entre três versões navegáveis.

## Regras

- **O preto conduz.** Texto, botão principal, foco e um bloco escuro por página.
- **O pastel pertence a um projeto ou agrupa conteúdo.** Nunca indica ação nem
  estado. Texto sobre pastel é sempre escuro.
- **A cor forte vem das telas.** A interface do site não compete com elas.
- **Cada capa mostra uma tela real,** sem moldura de aparelho e com texto
  alternativo. Se houver pessoas nela, os nomes são de exemplo e a página avisa.
- **Uma família de letra,** Onest, servida pelo próprio site.
- **O card inteiro é clicável,** mas o link é só o nome do projeto. Assim o leitor
  de tela ouve "Ecos Literários", e não o card todo.
- **Movimento é detalhe.** Só a capa se move, no hover, e para quando a pessoa
  pede menos movimento no sistema.
- **Área de toque** de pelo menos 44 px em botões e no menu.

Os valores ficam em [`src/styles/_tokens.scss`](../src/styles/_tokens.scss).

## Contrapartida conhecida

Cards arredondados com telas grandes são comuns em portfólios. O que diferencia
o site é o texto e o que cada caso conta, então a fatia 4 pesa mais que qualquer
efeito visual.

## Grade da Home

Com três projetos: um card largo e um estreito na primeira linha, e o terceiro na
linha inteira. Abaixo de 860 px, todos ficam empilhados.
