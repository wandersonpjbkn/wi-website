import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

const PAGES = ['/', '/sobre', '/privacidade', '/projetos/ecos-literarios', '/projetos/purple', '/projetos/storylic']

test.beforeEach(({ page }) =>
  page.route('https://cdn.example.com/**', route =>
    route.fulfill({ contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg"/>' })
  )
)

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

test('toda página do sitemap existe e aponta a imagem de compartilhamento na CDN', async ({ page, request }) => {
  const xml = await (await request.get('/sitemap.xml')).text()
  const paths = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => new URL(url!).pathname)
  expect(paths.sort()).toEqual([...PAGES].sort())

  for (const path of paths) {
    await page.goto(path)
    const image = await page.locator('meta[property="og:image"]').getAttribute('content')
    expect(image).toBe(
      `https://cdn.example.com/share/${path.startsWith('/projetos/') ? path.split('/')[2] : 'home'}.jpg`
    )
  }
})

test('o caso do Ecos conta problema, decisões e resultado', async ({ page }) => {
  await page.goto('/projetos/ecos-literarios')

  await expect(page.getByRole('heading', { level: 2 })).toHaveText([
    'O problema',
    'O que decidi',
    'O que mudou',
    'O que eu faria diferente',
    'Tem um projeto?',
  ])
})

test('o caso leva ao projeto no ar', async ({ page }) => {
  await page.goto('/projetos/storylic')

  const link = page.getByRole('main').getByRole('link', { name: 'Storylic', exact: true })
  await expect(link).toHaveAttribute('href', 'https://storylic.onrender.com')
  await expect(link).toHaveCSS('text-decoration-style', 'dashed')
  expect(await link.evaluate(element => element.clientHeight)).toBeGreaterThanOrEqual(44)
})

test('os casos seguem em ordem e o último leva ao Sobre', async ({ page }) => {
  await page.goto('/projetos/ecos-literarios', { waitUntil: 'networkidle' })
  await page.getByRole('link', { name: 'Próximo projeto Purple Comunicação' }).click()
  await page.getByRole('link', { name: 'Próximo projeto Storylic' }).click()
  await page.getByRole('link', { name: 'Mais sobre mim' }).click()

  await expect(page).toHaveURL('/sobre')
})

test('o Sobre termina levando ao caso do Ecos', async ({ page }) => {
  await page.goto('/sobre', { waitUntil: 'networkidle' })

  await expect(page.getByRole('heading', { level: 2 })).toHaveText([
    'Como trabalho',
    'Por onde passei',
    'Fora da tela',
    'De volta à tela',
    'Tem um projeto?',
  ])
  await page.getByRole('link', { name: 'Ver o caso do Ecos' }).click()
  await expect(page).toHaveURL('/projetos/ecos-literarios')
})

test('as fotos do Sobre vêm da CDN e têm descrição', async ({ page }) => {
  await page.goto('/sobre')
  const photos = await page
    .getByRole('main')
    .locator('img')
    .evaluateAll(images => images.map(image => [image.getAttribute('src'), image.getAttribute('alt')]))

  expect(photos.map(([src]) => src)).toEqual(
    ['portrait', 'running', 'origami', 'skates', 'concert', 'event', 'club'].map(
      file => `https://cdn.example.com/sections/${file}.webp`
    )
  )
  expect(photos.every(([, alt]) => alt)).toBe(true)
})

test.describe('no computador, as fotos do Sobre', () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  const spreadWidth = async (page: Page, top: number) => {
    await page.goto('/sobre', { waitUntil: 'networkidle' })
    const photos = page.getByRole('main').locator('img[src*="running"], img[src*="event"]')
    await photos.first().evaluate((image, y) => scrollTo(0, image.parentElement!.offsetTop - y), top)
    await page.waitForTimeout(100)
    const [first, last] = await photos.evaluateAll(images => images.map(image => image.getBoundingClientRect().x))
    return last! - first!
  }

  test('se abrem com a rolagem', async ({ page }) => {
    expect(await spreadWidth(page, 200)).toBeGreaterThan((await spreadWidth(page, 760)) + 300)
  })

  test('ficam paradas para quem pede menos movimento', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    expect(await spreadWidth(page, 200)).toBeCloseTo(await spreadWidth(page, 760), 0)
  })
})

test('sem as fotos, o Sobre continua legível e com saída', async ({ page }) => {
  await page.route('https://cdn.example.com/**', route => route.abort())
  await page.goto('/sobre')

  await expect(page.getByText('Também ajudei a fundar um clube de leitura')).toBeVisible()
  await expect(page.getByRole('link', { name: 'Ver o caso do Ecos' })).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0)
})

test('o link do Ecos pede aos buscadores para não seguir', async ({ page }) => {
  await page.goto('/projetos/ecos-literarios')

  await expect(page.getByRole('link', { name: 'Ecos Literários', exact: true })).toHaveAttribute('rel', 'nofollow')
})

for (const path of PAGES) {
  test(`${path} oferece a conversa no WhatsApp com a mensagem pronta`, async ({ page }) => {
    await page.goto(path)

    const link = page.getByRole('main').getByRole('link', { name: 'Conversar no WhatsApp' })
    const url = new URL((await link.getAttribute('href'))!)
    expect(url.origin + url.pathname).toBe('https://wa.me/5511900000000')
    expect(url.searchParams.get('text')).toBe('Olá, Wanderson! Vi o seu portfólio e quero conversar.')
  })
}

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
  await expect(page).toHaveTitle('Esta página quebrou · wi studio')
  await expect(page.getByRole('main')).toBeFocused()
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

for (const width of [320, 360, 390, 430]) {
  test(`a ${width} px, o topo cabe em uma linha, com um ícone para copiar o e-mail`, async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write'])
    await page.setViewportSize({ width, height: 700 })
    await page.goto('/', { waitUntil: 'networkidle' })
    const header = page.getByRole('banner')
    const copy = header.getByRole('button', { name: 'Copiar e-mail' })

    expect((await header.boundingBox())!.height).toBeLessThanOrEqual(80)
    expect((await copy.boundingBox())!.width).toBe(44)
    await expect(copy.locator('svg')).toBeVisible()
    await copy.click()
    await expect(header.getByRole('status')).toHaveText('E-mail copiado')
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('contato@example.com')
  })
}

test('em navegador sem popover, o aviso do e-mail fica escondido', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  const notice = page.locator('#email-popover')
  await notice.evaluate(element => element.removeAttribute('popover'))

  await expect(notice).toBeHidden()
})

test('a seção de contato oferece o e-mail ou uma conversa', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/', { waitUntil: 'networkidle' })
  const contact = page.locator('main section').last()

  await expect(contact.getByRole('link')).toHaveText(['Envie para o meu e-mail', 'Conversar no WhatsApp', 'LinkedIn'])
  await expect(contact.getByRole('link').first()).toHaveAttribute('href', 'mailto:contato@example.com')
  await expect(contact.getByRole('link').first()).toHaveCSS('text-decoration-style', 'dashed')
  await expect(contact.getByText('ou', { exact: true })).toBeVisible()

  const copy = contact.getByRole('button', { name: 'Copiar e-mail' })
  const icon = await copy.innerHTML()
  const box = (await copy.boundingBox())!
  expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44)
  await copy.click()
  await expect(contact.getByRole('status')).toHaveText('E-mail copiado')
  expect(await copy.innerHTML()).not.toBe(icon)
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('contato@example.com')
})

test.describe('quando o navegador não deixa copiar', () => {
  test.use({ viewport: { width: 320, height: 640 } })

  for (const region of ['navigation', 'main', 'contact'] as const) {
    test(`o endereço aparece na tela (${region})`, async ({ page }) => {
      await page.goto('/', { waitUntil: 'networkidle' })
      await page.evaluate(() =>
        Object.defineProperty(navigator, 'clipboard', {
          value: { writeText: () => Promise.reject(new Error('denied')) },
        })
      )
      const buttons = {
        navigation: page.getByRole('navigation').getByRole('button'),
        main: page.locator('main section').first().getByRole('button'),
        contact: page.locator('main section').last().getByRole('button'),
      }
      const button = buttons[region]
      const width = await button.evaluate(element => element.clientWidth)
      await button.press('Enter')

      const address = page.locator('[popover]:popover-open').getByRole('link', { name: 'contato@example.com' })
      await expect(address).toBeFocused()
      await expect(address).toBeInViewport({ ratio: 1 })
      if (region !== 'contact') await expect(button).toHaveText('Não copiou')
      await expect(button.locator('xpath=following-sibling::*[@role="status"]')).toHaveText('Não foi possível copiar.')
      expect(await button.evaluate(element => element.clientWidth)).toBe(width)

      await page.keyboard.press('Escape')
      await expect(address).toBeHidden()
      await expect(button).toBeFocused()

      await button.press('Enter')
      await page.getByRole('button', { name: 'Fechar' }).click()
      await expect(address).toBeHidden()
    })
  }
})

for (const [slug, name, legible] of [
  ['ecos-literarios', 'Ecos Literários', 576],
  ['purple', 'Purple Comunicação', 576],
  ['storylic', 'Storylic', 192],
] as const) {
  test(`no celular, a capa de ${name} fica em tamanho legível`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    const coverWidth = () =>
      page
        .getByRole('main')
        .locator(`img[src*="${slug.split('-')[0]}"]`)
        .first()
        .evaluate(image => image.getBoundingClientRect().width)

    await page.goto('/')
    expect(await coverWidth()).toBeGreaterThanOrEqual(legible)
    await page.goto(`/projetos/${slug}`)
    expect(await coverWidth()).toBeGreaterThanOrEqual(legible)
  })
}

test('nos cards empilhados, Ecos e Purple usam a mesma escala', async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 900 })
  await page.goto('/')
  const widths = await page
    .locator('article img:first-child')
    .evaluateAll(images => images.slice(0, 2).map(image => image.getBoundingClientRect().width))

  expect(widths[0]).toBe(widths[1])
})

test('no hover, a capa do card não perde o topo', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  const card = page.locator('article').first()
  await card.hover()
  await expect.poll(() => card.locator('img').evaluate(image => image.parentElement!.getAnimations().length)).toBe(0)

  expect(
    await card
      .locator('img')
      .evaluate(
        image => image.getBoundingClientRect().top - image.closest('div')!.parentElement!.getBoundingClientRect().top
      )
  ).toBeGreaterThanOrEqual(0)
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
