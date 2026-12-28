import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const PAGES = ['/', '/sobre', '/projetos/ecos-literarios', '/projetos/purple', '/projetos/storylic']

for (const path of PAGES) {
  test(`${path} abre sem erro, sem rolagem lateral e sem falha automática de acessibilidade`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', message => message.type() === 'error' && errors.push(message.text()))

    await page.goto(path, { waitUntil: 'networkidle' })

    expect(errors).toEqual([])
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0)
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  })
}

test('toda página do sitemap existe e tem imagem de compartilhamento', async ({ page, request }) => {
  const xml = await (await request.get('/sitemap.xml')).text()
  const paths = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => new URL(url!).pathname)
  expect(paths.sort()).toEqual([...PAGES].sort())

  for (const path of paths) {
    await page.goto(path)
    const image = await page.locator('meta[property="og:image"]').getAttribute('content')
    expect((await request.get(new URL(image!).pathname)).headers()['content-type']).toBe('image/jpeg')
  }
})

test('o caso do Ecos conta problema, decisões e resultado', async ({ page }) => {
  await page.goto('/projetos/ecos-literarios')

  await expect(page.getByRole('heading', { level: 2 })).toHaveText([
    'O problema',
    'O que decidi',
    'O que mudou',
    'O que eu faria diferente',
    'Tem algo em construção?',
  ])
})

test('o caso leva ao projeto no ar', async ({ page }) => {
  await page.goto('/projetos/storylic')

  await expect(page.getByRole('link', { name: 'Abrir o Storylic' })).toHaveAttribute(
    'href',
    'https://storylic.onrender.com'
  )
})

test('o link do Ecos pede aos buscadores para não seguir', async ({ page }) => {
  await page.goto('/projetos/ecos-literarios')

  await expect(page.getByRole('link', { name: 'Abrir o Ecos' })).toHaveAttribute('rel', 'nofollow')
})

test('o card inteiro leva ao caso, e o foco vai para a página nova', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.getByText('Vue 3 · Express · MongoDB').click({ force: true })

  await expect(page).toHaveURL('/projetos/ecos-literarios')
  await expect(page).toHaveTitle('Ecos Literários · wi studio')
  await expect(page.getByRole('main')).toBeFocused()
})

test('"Projetos" no menu leva à lista a partir de outra página', async ({ page }) => {
  await page.goto('/sobre', { waitUntil: 'networkidle' })
  await page.getByRole('navigation').getByRole('link', { name: 'Projetos' }).click()

  await expect(page).toHaveURL('/#projetos')
  await expect(page.getByRole('heading', { name: 'Ecos Literários' })).toBeInViewport()
})

for (const [origin, from, link] of [
  ['na Home', '/', 'Ver projetos'],
  ['a partir do Sobre', '/sobre', 'Projetos'],
] as const) {
  test(`${origin}, o teclado continua da lista de projetos`, async ({ page }) => {
    await page.goto(from, { waitUntil: 'networkidle' })
    await page.getByRole('link', { name: link, exact: true }).press('Enter')
    await expect(page).toHaveURL('/#projetos')
    await expect(page.locator('#projetos')).toBeFocused()
    await page.keyboard.press('Tab')

    await expect(page.getByRole('link', { name: 'Ecos Literários' })).toBeFocused()
  })
}

test('uma página que quebra explica em português e tem saída', async ({ page }) => {
  await page.goto('/sobre', { waitUntil: 'networkidle' })
  await page.evaluate(() => {
    const join = Array.prototype.join
    Array.prototype.join = function (separator) {
      if (separator === ' · ') throw new Error('injected')
      return join.call(this, separator)
    }
  })
  await page.getByRole('navigation').getByRole('link', { name: 'Projetos' }).click()

  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Esta página quebrou.')
  await expect(page.getByRole('navigation')).toBeVisible()
  await page.getByRole('link', { name: 'Voltar ao início' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Desenvolvo interfaces/)
})

test('copia o e-mail e confirma', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.getByRole('navigation').getByRole('button').click()

  await expect(page.getByRole('navigation').getByRole('button')).toHaveText('E-mail copiado')
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('contato@example.com')
})

for (const path of ['/nao-existe', '/projetos/nao-existe']) {
  test(`${path} diz que a página não existe`, async ({ page }) => {
    const response = await page.goto(path)

    expect(response?.status()).toBe(404)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Esta página não existe.')
    await expect(page).toHaveTitle('Página não encontrada · wi studio')
  })
}

test.describe('sem JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('o conteúdo e a navegação continuam funcionando', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('link', { name: 'Ecos Literários' }).click()

    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Ecos Literários')
  })

  test('o endereço errado também se explica', async ({ page }) => {
    await page.goto('/nao-existe')

    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Esta página não existe.')
  })
})
