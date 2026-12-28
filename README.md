# wi studio

Site e portfólio de Wanderson P Jesus, para [wistudio.com.br](https://wistudio.com.br).
React, React Router, TypeScript, Vite e SCSS Modules. Ainda não publicado.

## Rodar

Requer Node 22.22.2 ou mais novo e Yarn 1.

```bash
yarn
cp .env.example .env
yarn dev
```

O e-mail de contato vem de `VITE_BASE_EMAIL`, o número do WhatsApp, de `VITE_BASE_PHONE`
(com 55 e DDD), e o endereço das imagens, de `VITE_CDN_URL`, todos no `.env`. Sem um
deles, o build para. `VITE_GTM_ID` é opcional: sem ele, não há medição nem aviso de cookies. As imagens ficam fora do
repositório: ver [Publicação](docs/DEPLOY.md).

## Comandos

| Comando | O que faz |
| --- | --- |
| `yarn dev` | Abre o site em desenvolvimento |
| `yarn build` | Gera as páginas em `build/client` |
| `yarn preview` | Serve o que o build gerou |
| `yarn images` | Refaz o ícone do iPhone e as imagens de compartilhamento, em `r2/share`, para enviar ao R2. Rode ao mudar nome ou capa de projeto |
| `yarn images:check` | Depois do build, confere se cada imagem do site existe no R2 |
| `yarn test` | Testes de unidade |
| `yarn test:e2e` | Testes no navegador, em desktop e celular |
| `yarn ts` · `yarn lint` · `yarn format` | Tipos, lint e formatação |

Na primeira vez, os testes no navegador pedem `yarn playwright install chromium`.

## Docs

Decisões e textos ficam em [`docs/`](docs/README.md).
