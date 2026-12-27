# wi studio

Site e portfólio de Wanderson P Jesus, para [wistudio.com.br](https://wistudio.com.br).
React, React Router, TypeScript, Vite e SCSS Modules. Ainda não publicado.

## Rodar

Requer Node 22.22.2 ou mais novo.

```bash
npm install
cp .env.example .env
npm run dev
```

O e-mail de contato vem de `VITE_BASE_EMAIL`, no `.env`. Sem ele, o build para.

## Comandos

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Abre o site em desenvolvimento |
| `npm run build` | Gera as páginas em `build/client` |
| `npm run preview` | Serve o que o build gerou |
| `npm run images` | Refaz as imagens de compartilhamento e o ícone do iPhone. Rode ao mudar nome ou capa de projeto |
| `npm test` | Testes de unidade |
| `npm run test:e2e` | Testes no navegador, em desktop e celular |
| `npm run ts` · `npm run lint` · `npm run format` | Tipos, lint e formatação |

Na primeira vez, os testes no navegador pedem `npx playwright install chromium`.

## Docs

Decisões, textos e o guia de Vue para React ficam em [`docs/`](docs/README.md).
