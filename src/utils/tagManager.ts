const SCRIPT_URL = 'https://www.googletagmanager.com/gtm.js'
const ANALYTICS_COOKIE = /^_ga(_|$)/

export const gtmId = import.meta.env.VITE_GTM_ID

declare global {
  interface Window {
    dataLayer?: unknown[]
  }
}

const gtag: (...command: unknown[]) => void = function () {
  // eslint-disable-next-line prefer-rest-params -- Google reads the arguments object, not an array
  window.dataLayer?.push(arguments)
}

export const loadTagManager = () => {
  if (!gtmId || window.dataLayer) return

  window.dataLayer = []
  gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })

  const script = document.createElement('script')
  script.async = true
  script.src = `${SCRIPT_URL}?id=${gtmId}`
  document.head.append(script)
}

const clearAnalyticsCookies = () => {
  const labels = location.hostname.split('.')
  const domains = labels.map((_, index) => `; domain=${labels.slice(index).join('.')}`)

  document.cookie
    .split('; ')
    .map(cookie => cookie.split('=')[0]!)
    .filter(name => ANALYTICS_COOKIE.test(name))
    .forEach(name =>
      ['', ...domains].forEach(domain => {
        document.cookie = `${name}=; path=/; max-age=0${domain}`
      })
    )
}

export const unloadTagManager = () => {
  if (!window.dataLayer) return

  gtag('consent', 'update', { analytics_storage: 'denied' })
  clearAnalyticsCookies()
  location.reload()
}

export const trackWhatsappClick = (label: string) =>
  window.dataLayer?.push({ event: 'whatsapp_click', target: 'cta', action: 'click', 'target-properties': label })
