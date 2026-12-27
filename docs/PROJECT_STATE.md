# Estado do projeto

## Decidido

- **Nome e domínio:** wi studio, em wistudio.com.br.
- **Público:** quem contrata front-end para produto.
- **Casos:** Ecos Literários, Purple Comunicação, Gears e Storylic.
- **Título da Home:** "Desenvolvo interfaces de produto, do diagnóstico ao código."
- **Páginas:** Home, caso (`/projetos/:slug`) e Sobre.
- **React** é requisito do projeto. O site da Purple, em Vue, é referência de
  estrutura; nada de código, conteúdo ou identidade é herdado dele.
- **Contato por variável de ambiente:** o e-mail entra no build por
  `VITE_BASE_EMAIL`, como na Purple, e o repositório leva só um `.env.example`
  sem o valor. Isso o mantém fora do código, não do site: ele aparece na página.
- **Idioma:** conteúdo e docs em português; código, identificadores e commits em
  inglês.

## Proposto

- **Stack:** React, React Router em modo framework com pré-renderização,
  TypeScript, Vite e SCSS Modules. Confirmar as versões no início da fatia 3.
- **Sem gerenciador de estado global** até existir estado que justifique.
- **Cor:** base em branco e preto. Uma cor de ação e tons pastel em capas são
  hipóteses para testar na fatia 2.

## Fatias

| # | Fatia | Situação |
| --- | --- | --- |
| 1 | Definição: posicionamento, casos e textos | Em revisão |
| 2 | Visual: três direções navegáveis (Leitura, Vitrine e Estados) | Aguardando escolha |
| 3 | Base em React e guia de Vue para React | A fazer |
| 4 | Páginas de caso, acessibilidade, SEO e publicação | A fazer |

As fatias organizam o trabalho. A publicação acontece uma vez, no fim da 4.

## Pendências

- **Versão pública do currículo:** o PDF não deve levar telefone.
- **READMEs** de `ecos-literarios` e `storylic`, que ainda são o modelo do Vite.
- **Direção visual:** escolher uma das três, ou uma combinação, antes da fatia 3.
- **Captura da Gears:** é o único caso ainda sem imagem.
- **Fatos de cada caso:** ver "Falta" em [`CASES`](CASES.md).
