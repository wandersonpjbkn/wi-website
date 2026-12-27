import type { ReactNode } from 'react'
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router'

import { AppFooter } from '@/components/layout/AppFooter'
import { AppHeader } from '@/components/layout/AppHeader'
import { ContactSection } from '@/components/sections/ContactSection'
import { useFocusOnNavigation } from '@/hooks/useFocusOnNavigation'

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

/** Shown while the browser finds the route of an address that has no prerendered page. */
export const HydrateFallback = () => null

const App = () => {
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
        <Outlet />
        <ContactSection />
      </main>
      <AppFooter />
    </>
  )
}

export default App
