# Do Vue ao React

Guia para ler este código vindo do site da
[Purple](https://github.com/wandersonpjbkn/purple-website). Cada par abaixo existe
nos dois repositórios.

## A diferença que explica as outras

No Vue, o `setup` roda **uma vez**, e o que muda são os `ref`. No React, a função
do componente roda **de novo a cada mudança de estado** e devolve a tela inteira
daquele momento.

Três consequências:

- Valor calculado é uma `const` comum. Não precisa de `computed`.
- O estado não se altera; se substitui: `setStatus('copied')`, nunca
  `status.value = 'copied'`.
- Durante uma execução, o estado é fixo. Ler `status` logo depois de
  `setStatus` ainda dá o valor antigo.

## Onde fica cada coisa

| Papel | Purple (Vue) | wi studio (React) |
| --- | --- | --- |
| Documento HTML | `index.html` | `Layout` em `src/root.tsx` |
| Entrada do app | `src/main.ts` | o React Router cuida disso |
| Casca do site | `src/App.vue` | `App` em `src/root.tsx` |
| Rotas | `src/router/` | `src/routes.ts` |
| Páginas | `src/pages/*.vue` | `src/pages/*.tsx` |
| Componentes | `src/components/{layout,sections,ui}` | as mesmas pastas |
| Lógica com estado | `src/composables/` | `src/hooks/` |
| Conteúdo | `src/data/*.json` | `src/data/*.ts`, com tipos conferidos |
| Título e SEO | `src/composables/usePageMeta.ts` | `src/utils/pageMeta.ts` e `meta` de cada página |
| Estilo do componente | `<style scoped>` | `*.module.scss` ao lado do arquivo |
| HTML pronto no build | `scripts/prerender.mjs`, com Chromium | `prerender` em `react-router.config.ts` |
| Estado global | Pinia | não existe, porque nada precisa dele |

## Pares para ler lado a lado

### 1. Componente simples

`ServiceTeaserCard.vue` → [`ProjectCard.tsx`](../src/components/ui/ProjectCard.tsx)

```vue
<h3>{{ service.title }}</h3>
<RouterLink :to="`/servicos#${service.id}`">Conhecer o serviço</RouterLink>
```

```tsx
<h3>
  <Link to={`/projetos/${slug}`}>{name}</Link>
</h3>
```

- `defineProps<{…}>()` vira o parâmetro da função, com valor padrão no próprio
  parâmetro.
- `{{ }}` e `:to` viram a mesma coisa: `{ }`.
- `v-for` vira `.map()`, e o `:key` vira `key`.
- `:class` não tem atalho: a classe é uma string montada por você.

### 2. Casca e `slot`

`App.vue` → [`root.tsx`](../src/root.tsx)

- `<RouterView />` vira `<Outlet />`.
- `<slot />` vira a prop `children`, como em `Layout`.
- Um componente devolve um elemento só; `<>…</>` agrupa sem criar tag.

### 3. Botão que também é link

`BaseButton.vue` → [`Button.tsx`](../src/components/ui/Button.tsx)

Na Purple, `tag` escolhe entre botão e link. Aqui são dois componentes, `Button` e
`ButtonLink`, com o mesmo estilo. O TypeScript passa a impedir um link sem
destino, e `{...props}` faz o papel de `v-bind="$attrs"`.

### 4. Composable → hook

`useMail.ts` → [`useCopyEmail.ts`](../src/hooks/useCopyEmail.ts)

```ts
const status = ref<ContactStatus>('idle')
status.value = 'sending'
```

```ts
const [result, setResult] = useState<{ status: CopyStatus }>({ status: 'idle' })
setResult({ status: 'copied' })
```

A ideia é a mesma: uma função `use…` que guarda estado e devolve o que a tela usa.
A regra nova é que hooks são chamados sempre no topo do componente, nunca dentro
de `if` ou laço. O lint acusa.

### 5. Efeito

O mesmo arquivo mostra o `useEffect`, que volta o botão ao normal depois de 2,5 s:

```ts
useEffect(() => {
  if (result.status === 'idle') return
  const timer = setTimeout(() => setResult({ status: 'idle' }), RESET_AFTER)
  return () => clearTimeout(timer)
}, [result])
```

O estado é um objeto, e não só o texto, porque o React ignora um valor igual ao
anterior. Um objeto novo a cada cópia faz o tempo recomeçar no segundo clique.

A lista no fim diz quando repetir, e a função devolvida limpa a anterior. Parece um
`watch`, mas serve para outra coisa: **sincronizar com algo de fora do React**, como
um cronômetro ou o foco do navegador. Reagir a clique é na função do clique;
calcular valor é na `const`.

[`useFocusOnNavigation.ts`](../src/hooks/useFocusOnNavigation.ts) é o outro caso, e
mostra o `useRef`: um valor que sobrevive entre execuções sem redesenhar a tela.
Também é assim que se alcança um elemento, como o `ref="…"` do template.

### 6. Título e SEO

`usePageMeta()` → `meta`, como em [`HomePage.tsx`](../src/pages/HomePage.tsx)

Na Purple, a página chama uma função durante o `setup`. Aqui ela **exporta** `meta`,
e o React Router lê esse export antes de desenhar. Por isso o título já está no
HTML gerado, sem abrir um navegador.

## Tropeços comuns

| Hábito do Vue | O que acontece no React |
| --- | --- |
| `class` e `for` | São `className` e `htmlFor` |
| `v-if` com número: `{itens.length && …}` | Com lista vazia, aparece um `0` na tela. Use `itens.length > 0 &&` |
| `itens.push(x)` | Nada muda na tela. Use `setItens([...itens, x])` |
| `v-model` | Não existe: é `value` mais `onChange` |
| `watch` para calcular valor | Vira `useEffect` desnecessário. Calcule direto |
| Estilo solto no `scoped` | A classe precisa ser importada: `styles.card` |

## Ordem sugerida de leitura

1. `src/routes.ts`
2. `src/pages/HomePage.tsx`
3. `src/components/ui/ProjectCard.tsx`
4. `src/hooks/useCopyEmail.ts` e `src/components/ui/CopyEmailButton.tsx`
5. `src/root.tsx`
