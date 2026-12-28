# Publicação

O site é estático e vai para o Render. O [`render.yaml`](../render.yaml) tem a
configuração completa e serve de duas formas: como Blueprint ou como gabarito para
criar o serviço pelo painel.

## Criar pelo painel

1. **New > Static Site**, com o repositório `wi-website`.
2. **Build Command:** `yarn install --frozen-lockfile && yarn build && yarn images:check`. **Publish Directory:** `build/client`.
3. **Variáveis:** `VITE_BASE_EMAIL`, `VITE_BASE_PHONE` e `VITE_CDN_URL=https://cdn.wistudio.com.br` (sem uma
   delas o build para), `VITE_SITE_URL=https://wistudio.com.br` e `VITE_GTM_ID` (sem ela, o site sai
   sem medição e sem aviso de cookies).
4. **Redirects/Rewrites** e **Headers:** copiar do `render.yaml`.
5. **Custom Domains:** `wistudio.com.br`, e criar no DNS os registros que o Render pedir.

## Decisões

- **Sem regra `/*`.** Com ela, endereço errado responderia 200 com a página errada.
  Sem ela, o Render usa o `404.html`, com status 404. Fonte: equipe do Render em
  https://community.render.com/t/custom-404-page/26172 e no tópico 746. Conferir
  depois de publicar.
- **Uma regra por página.** O site da Purple registrou que o Render não abre
  `/pasta/index.html` sozinho. Caso novo pede regra nova, e um teste cobra isso.
- **Sitemap e `robots.txt` nascem no build**, a partir das páginas que ele gerou.
- **O `404.html` também nasce no build**, como cópia da página genérica do React
  Router. Cada endereço válido tem HTML próprio, então ela só aparece no que não existe.
- **Cache longo só em `/assets`**, porque o nome desses arquivos muda com o conteúdo.
- **As imagens ficam em um R2 da Cloudflare**, fora do repositório: `sections/` (fotos do
  Sobre), `projects/` (telas dos casos) e `share/` (imagens de compartilhamento). O build
  completa o endereço com `VITE_CDN_URL`, sem barra no fim. Imagem nova vai para o R2 antes
  da publicação; o `yarn images:check`, no fim do
  build do Render, para a publicação se faltar alguma. Em
  desenvolvimento, o endereço é o `r2.dev`; em produção, `https://cdn.wistudio.com.br`,
  porque o `r2.dev` tem limite de acessos. Fonte:
  https://developers.cloudflare.com/r2/buckets/public-buckets/

## Medição e consentimento

- **O Google Tag Manager só carrega depois do aceite.** Antes disso, nada é pedido ao Google.
  É o modo básico do Consent Mode. Fonte:
  https://developers.google.com/tag-platform/security/concepts/consent-mode
- **O aceite vale só para análise.** Os três sinais de anúncio vão sempre negados, então tag
  de anúncio no contêiner exige mudar o aviso, a página de privacidade e `src/utils/tagManager.ts`.
- **Recusar depois de aceitar** apaga os cookies `_ga` e recarrega a página sem o contêiner, em todas as abas abertas.
- **Recusar e Aceitar têm o mesmo peso**, como pede o guia de cookies da ANPD (outubro de 2022).
- **Quais tags existem** se decide no painel do GTM. O site envia o evento `whatsapp_click`, com os
  mesmos campos da Purple (`target`, `action` e `target-properties`). As páginas trocam sem recarregar,
  e contar cada uma pede a medição otimizada do GA4 ou o acionador de mudança no histórico.
- **Trocar a ferramenta de análise** pede revisar a página de privacidade: o prazo de dois anos
  é o padrão dos cookies do Google Analytics 4. Fonte:
  https://support.google.com/analytics/answer/11397207

## Conferir depois de publicar

- `/sobre` e cada caso abrem direto pelo endereço, com e sem barra no fim.
- `/nao-existe` responde com status 404 e mostra "Esta página não existe".
- O link enviado no WhatsApp mostra a imagem.
- "Copiar e-mail" copia o endereço certo.
- Depois do domínio ativo: enviar `/sitemap.xml` no Google Search Console.
