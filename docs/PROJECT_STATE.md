# Estado do projeto

## Decidido

- **Nome e domínio:** wi studio, em wistudio.com.br.
- **Público:** quem contrata front-end para produto.
- **Casos:** Ecos Literários, Purple Comunicação e Storylic. A Gears saiu
  porque a empresa trocou o site, e a versão do autor não está mais no ar.
- **Direção visual:** Vitrine, a B das três testadas. Ver [`DESIGN`](DESIGN.md).
- **Stack:** React 19, React Router 8 com páginas geradas no build, TypeScript,
  Vite 8 e SCSS Modules. Sem estado global até existir estado que justifique.
- **Título da Home:** "Desenvolvo interfaces de produto, do diagnóstico ao código."
- **Páginas:** Home, caso (`/projetos/:slug`) e Sobre.
- **React** é requisito do projeto. O site da Purple, em Vue, é referência de
  estrutura; nada de código, conteúdo ou identidade é herdado dele.
- **Contato por variável de ambiente:** o e-mail entra no build por
  `VITE_BASE_EMAIL`, como na Purple, e o repositório leva só um `.env.example`
  sem o valor. Isso o mantém fora do código, não do site: ele aparece na página.
- **Idioma:** conteúdo e docs em português; código, identificadores e commits em
  inglês.

## Fatias

| # | Fatia | Situação |
| --- | --- | --- |
| 1 | Definição: posicionamento, casos e textos | Em revisão |
| 2 | Visual: três direções navegáveis (Leitura, Vitrine e Estados) | Feita |
| 3 | Base em React e guia de Vue para React | Feita |
| 4 | Páginas de caso, acessibilidade, SEO e publicação | Em andamento |

As fatias organizam o trabalho. A publicação acontece uma vez, no fim da 4.

## Pendências

- **Versão pública do currículo:** o PDF não deve levar telefone.
- **READMEs** de `ecos-literarios` e `storylic`, que ainda são o modelo do Vite.
- **Páginas de caso:** o Ecos está escrito e serve de molde. Purple e Storylic
  ainda mostram só a abertura.
- **Botão do currículo:** está em [`COPY`](COPY.md) e entra no Sobre quando houver
  um PDF sem telefone.
- **Antes de publicar, no Ecos:** o `robots.txt` bloqueia os buscadores, que assim
  não leem o `noindex` da página. Com um link público, o endereço pode aparecer na
  busca. A correção é liberar a leitura e manter o `noindex`.
- **Hospedagem:** precisa servir `__spa-fallback.html` em endereço desconhecido,
  de preferência com status 404.
- **Licença:** o rodapé diz "código aberto", e o repositório ainda não tem licença.
- **Favicon:** provisório.
- **Fatos de cada caso:** ver "Falta" em [`CASES`](CASES.md).
