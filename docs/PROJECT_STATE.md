# Estado do projeto

## Decidido

- **Nome e domínio:** wi studio, em wistudio.com.br.
- **Público:** quem contrata e clientes de projeto. Ver [`POSITIONING`](POSITIONING.md).
- **Casos:** Ecos Literários, Purple Comunicação e Storylic. A Gears saiu
  porque a empresa trocou o site, e a versão do autor não está mais no ar.
- **Direção visual:** Vitrine, a B das três testadas. Ver [`DESIGN`](DESIGN.md).
- **Stack:** React 19, React Router 8 com páginas geradas no build, TypeScript,
  Vite 8 e SCSS Modules. Sem estado global até existir estado que justifique.
- **Título da Home:** "Desenvolvo interfaces de produto, do diagnóstico ao código."
- **Páginas:** Home, caso (`/projetos/:slug`), Sobre e Privacidade.
- **Medição:** Google Tag Manager, só depois do aceite. Ver [`DEPLOY`](DEPLOY.md).
- **React** é requisito do projeto. O site da Purple, em Vue, é referência de
  estrutura; nada de código, conteúdo ou identidade é herdado dele.
- **Contato por variável de ambiente:** o e-mail e o número do WhatsApp entram no
  build por `VITE_BASE_EMAIL` e `VITE_BASE_PHONE`, como na Purple, e o repositório leva só um `.env.example`
  sem os valores. Isso os mantém fora do código, não do site: os dois saem na página.
- **Hospedagem:** Render, como site estático. Ver [`DEPLOY`](DEPLOY.md).
- **Idioma:** conteúdo e docs em português; código, identificadores e commits em
  inglês.

## Fatias

| # | Fatia | Situação |
| --- | --- | --- |
| 1 | Definição: posicionamento, casos e textos | Em revisão |
| 2 | Visual: três direções navegáveis (Leitura, Vitrine e Estados) | Feita |
| 3 | Base em React | Feita |
| 4 | Páginas de caso, acessibilidade, SEO e publicação | Em andamento |

As fatias organizam o trabalho. A publicação acontece uma vez, no fim da 4.

## Pendências

- **Versão pública do currículo:** o PDF não deve levar telefone.
- **READMEs** de `ecos-literarios` e `storylic`, que ainda são o modelo do Vite.
- **Botão do currículo:** está em [`COPY`](COPY.md) e entra no Sobre quando houver
  um PDF sem telefone.
- **Fatos de cada caso:** ver "Falta" em [`CASES`](CASES.md).
