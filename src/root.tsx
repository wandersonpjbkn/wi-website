import type { ReactNode } from 'react'
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router'

import { AppFooter } from '@/components/layout/AppFooter'
import { AppHeader } from '@/components/layout/AppHeader'
import { ContactSection } from '@/components/sections/ContactSection'
import { useFocusOnNavigation } from '@/hooks/useFocusOnNavigation'
import NotFoundPage, { meta as notFoundMeta } from '@/pages/NotFoundPage'

import '@fontsource-variable/onest/index.css'
import '@/styles/main.scss'

/** The document itself: what index.html is in a Vue project. */
export const Layout = ({ children }: { children: ReactNode }) => (
  <html lang="pt-BR">
    <head>
      <meta charSet="utf-8" />
      <meta
        name="viewport"
        content="width=device-width, initial-scale=1"
      />
      <link
        rel="icon"
        href="/favicon.svg"
        type="image/svg+xml"
      />
      <link
        rel="apple-touch-icon"
        href="/apple-touch-icon.png"
      />
      <Meta />
      <Links />
    </head>
    <body>
      {children}
      <ScrollRestoration />
      <Scripts />
    </body>
  </html>
)

/** Every page replaces this one, so it only remains where there is no page. */
export const meta = notFoundMeta

const Shell = ({ children }: { children: ReactNode }) => {
  const main = useFocusOnNavigation<HTMLElement>()

  return (
    <>
      <a
        className="skip-link"
        href="#conteudo"
      >
        Pular para o conteúdo
      </a>
      <AppHeader />
      <main
        id="conteudo"
        ref={main}
        tabIndex={-1}
      >
        {children}
        <ContactSection />
      </main>
      <AppFooter />
    </>
  )
}

/** Every valid address has its own HTML, so the generic one (404.html) is only served where there is no page. */
export const HydrateFallback = () => (
  <Shell>
    <NotFoundPage />
  </Shell>
)

const App = () => (
  <Shell>
    <Outlet />
  </Shell>
)

export default App
