import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

const GTM = 'https://www.googletagmanager.com/**'

const trackRequests = async (page: Page) => {
  const requests: string[] = []
  await page.route('https://cdn.example.com/**', route =>
    route.fulfill({ contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg"/>' })
  )
  await page.route(GTM, route => {
    requests.push(route.request().url())
    return route.fulfill({
      contentType: 'text/javascript',
      body: 'document.cookie = "_ga=GA1.1.1.1; path=/"; document.cookie = "_ga_TEST=1; path=/"',
    })
  })
  return requests
}

const notice = (page: Page) => page.getByRole('region', { name: 'Aviso de cookies' })
const preferences = (page: Page) => page.getByRole('button', { name: 'Preferências de cookies' })
const analyticsCookies = async (page: Page) =>
  (await page.context().cookies()).map(({ name }) => name).filter(name => name.startsWith('_ga'))

test.use({ storageState: { cookies: [], origins: [] } })

test('nada do Google carrega antes da escolha, e o aviso não prende a página', async ({ page }) => {
  const requests = await trackRequests(page)
  await page.goto('/', { waitUntil: 'networkidle' })

  await expect(notice(page)).toBeVisible()
  await expect(page.locator('body')).toBeFocused()
  expect(requests).toEqual([])
  expect(await page.context().cookies()).toEqual([])
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
})

test('recusar dispensa o aviso, e nada carrega nas próximas páginas', async ({ page }) => {
  const requests = await trackRequests(page)
  await page.goto('/', { waitUntil: 'networkidle' })
  await notice(page).getByRole('button', { name: 'Recusar' }).click()
  await expect(notice(page)).toBeHidden()

  await page.goto('/sobre', { waitUntil: 'networkidle' })

  await expect(notice(page)).toBeHidden()
  expect(requests).toEqual([])
})

test('aceitar carrega o contêiner uma vez, só com análise liberada, e vale na próxima visita', async ({ page }) => {
  const requests = await trackRequests(page)
  await page.goto('/', { waitUntil: 'networkidle' })
  await notice(page).getByRole('button', { name: 'Aceitar' }).click()
  await expect(notice(page)).toBeHidden()

  await expect.poll(() => requests).toEqual(['https://www.googletagmanager.com/gtm.js?id=GTM-TEST'])
  const [consent, start] = await page.evaluate(() => window.dataLayer!.map(entry => JSON.parse(JSON.stringify(entry))))
  expect(consent).toEqual({
    0: 'consent',
    1: 'default',
    2: {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    },
  })
  expect(start.event).toBe('gtm.js')

  await page.getByRole('navigation').getByRole('link', { name: 'Sobre' }).click()
  await expect(page).toHaveURL('/sobre')
  expect(requests).toHaveLength(1)

  await page.reload({ waitUntil: 'networkidle' })
  expect(requests).toHaveLength(2)
  await expect(notice(page)).toBeHidden()
})

test('mudar de ideia apaga os cookies de análise e descarrega o contêiner', async ({ page }) => {
  const requests = await trackRequests(page)
  await page.goto('/', { waitUntil: 'networkidle' })
  await notice(page).getByRole('button', { name: 'Aceitar' }).click()
  await expect.poll(() => analyticsCookies(page)).toEqual(['_ga', '_ga_TEST'])

  await preferences(page).click()
  await expect(notice(page)).toBeFocused()
  await Promise.all([page.waitForEvent('load'), notice(page).getByRole('button', { name: 'Recusar' }).click()])
  await page.waitForLoadState('networkidle')

  expect(await analyticsCookies(page)).toEqual([])
  expect(await page.evaluate(() => window.dataLayer)).toBeUndefined()
  expect(requests).toHaveLength(1)
  await expect(notice(page)).toBeHidden()
})

test('a escolha vale nas outras abas abertas', async ({ page, context }) => {
  await trackRequests(page)
  const other = await context.newPage()
  await trackRequests(other)
  await page.goto('/', { waitUntil: 'networkidle' })
  await other.goto('/sobre', { waitUntil: 'networkidle' })

  await notice(page).getByRole('button', { name: 'Aceitar' }).click()
  await expect(notice(other)).toBeHidden()
  await expect.poll(() => other.evaluate(() => !!window.dataLayer)).toBe(true)
  await expect.poll(() => analyticsCookies(page)).toEqual(['_ga', '_ga_TEST'])

  await preferences(other).click()
  await Promise.all([
    page.waitForEvent('load'),
    other.waitForEvent('load'),
    notice(other).getByRole('button', { name: 'Recusar' }).click(),
  ])
  for (const tab of [page, other]) {
    await tab.waitForLoadState('networkidle')
    expect(await tab.evaluate(() => window.dataLayer)).toBeUndefined()
    await expect(notice(tab)).toBeHidden()
  }
  expect(await analyticsCookies(page)).toEqual([])
})

test('com o aviso ainda aberto, "Preferências de cookies" leva o foco a ele, e um Esc recusa', async ({ page }) => {
  await trackRequests(page)
  await page.goto('/', { waitUntil: 'networkidle' })
  await preferences(page).click()
  await expect(notice(page)).toBeFocused()
  await preferences(page).click()
  await expect(notice(page)).toBeFocused()

  await page.keyboard.press('Escape')

  await expect(notice(page)).toBeHidden()
  await expect(preferences(page)).toBeFocused()
  expect(await page.evaluate(() => localStorage.getItem('consent'))).toBe('rejected')
})

for (const [width, height] of [
  [320, 640],
  [844, 390],
] as const) {
  test(`a ${width} por ${height}, com Tab, o aviso vem antes do menu e nunca cobre o foco`, async ({ page }) => {
    await trackRequests(page)
    await page.setViewportSize({ width, height })
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.keyboard.press('Tab')
    await page.keyboard.press('Tab')
    await expect(notice(page).getByRole('link', { name: 'Saiba mais' })).toBeFocused()

    const uncovered = () =>
      page.evaluate(() => {
        const element = document.activeElement!
        const banner = document.querySelector('[aria-label="Aviso de cookies"]')!
        if (element === document.body || banner.contains(element)) return true
        return element.getBoundingClientRect().bottom <= banner.getBoundingClientRect().top
      })
    const total = await page.locator('a[href], button').count()
    for (const key of ['Tab', 'Shift+Tab']) {
      for (let step = 0; step < total; step++) {
        await page.keyboard.press(key)
        expect(await uncovered(), `${key} ${step}`).toBe(true)
      }
    }
  })
}

test('Esc recusa na primeira vez e, ao reabrir, só fecha', async ({ page }) => {
  await trackRequests(page)
  await page.goto('/', { waitUntil: 'networkidle' })
  await notice(page).getByRole('button', { name: 'Recusar' }).press('Escape')
  await expect(notice(page)).toBeHidden()
  expect(await page.evaluate(() => localStorage.getItem('consent'))).toBe('rejected')

  await preferences(page).click()
  await notice(page).getByRole('button', { name: 'Aceitar' }).click()
  await expect(preferences(page)).toBeFocused()
  await preferences(page).click()
  await page.keyboard.press('Escape')

  await expect(notice(page)).toBeHidden()
  await expect(preferences(page)).toBeFocused()
  expect(await page.evaluate(() => localStorage.getItem('consent'))).toBe('accepted')
})

test('o clique no WhatsApp só vira evento depois do aceite', async ({ page }) => {
  await trackRequests(page)
  await page.route('https://wa.me/**', route => route.fulfill({ status: 204 }))
  await page.goto('/', { waitUntil: 'networkidle' })
  const whatsapp = page.getByRole('link', { name: 'Conversar no WhatsApp' })

  await whatsapp.click()
  expect(await page.evaluate(() => window.dataLayer)).toBeUndefined()

  await notice(page).getByRole('button', { name: 'Aceitar' }).click()
  await whatsapp.click()
  expect(await page.evaluate(() => window.dataLayer!.at(-1))).toEqual({
    event: 'whatsapp_click',
    target: 'cta',
    action: 'click',
    'target-properties': 'contact',
  })
})

for (const width of [320, 390, 768, 1440]) {
  test(`a ${width} px, o aviso cabe na tela, com dois botões iguais, e não cobre o rodapé nem o foco`, async ({
    page,
  }) => {
    await trackRequests(page)
    await page.setViewportSize({ width, height: 700 })
    await page.goto('/', { waitUntil: 'networkidle' })
    const [reject, accept] = await Promise.all(
      ['Recusar', 'Aceitar'].map(name =>
        notice(page)
          .getByRole('button', { name })
          .evaluate(button => {
            const { width, height } = button.getBoundingClientRect()
            const { backgroundColor, color, fontWeight } = getComputedStyle(button)
            return { width: Math.round(width), height, backgroundColor, color, fontWeight }
          })
      )
    )
    expect(reject).toEqual(accept)
    expect(reject!.height).toBeGreaterThanOrEqual(44)
    await expect(notice(page)).toBeInViewport({ ratio: 1 })
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0)

    await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight))
    const top = async () => (await notice(page).boundingBox())!.y
    const bottom = async () => {
      const box = (await page.getByRole('contentinfo').boundingBox())!
      return box.y + box.height
    }
    expect(await bottom()).toBeLessThanOrEqual(await top())

    await page.evaluate(() => scrollTo(0, 0))
    for (const link of await page.getByRole('main').getByRole('link').all()) {
      await link.evaluate(element => element.focus({ preventScroll: true }))
      const box = (await link.boundingBox())!
      if (box.y < 700) expect(box.y + box.height).toBeLessThanOrEqual(await top())
    }
  })
}

test('"Saiba mais" leva à página de privacidade, que também abre pelo rodapé', async ({ page }) => {
  await trackRequests(page)
  await page.goto('/', { waitUntil: 'networkidle' })
  await notice(page).getByRole('link', { name: 'Saiba mais' }).click()

  await expect(page).toHaveURL('/privacidade')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Privacidade')
  await expect(notice(page)).toBeVisible()
  await expect(page.getByRole('contentinfo').getByRole('link', { name: 'Privacidade' })).toBeVisible()
})
