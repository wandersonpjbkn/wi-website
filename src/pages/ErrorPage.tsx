import { useEffect } from 'react'

import { MessageSection } from '@/components/sections/MessageSection'
import { ButtonLink } from '@/components/ui/Button'
import { SITE_NAME } from '@/data/site'

export const ErrorPage = () => {
  useEffect(() => {
    document.title = `Esta página quebrou · ${SITE_NAME}`
    document.querySelector('main')?.focus({ preventScroll: true })
  }, [])

  return (
    <MessageSection
      title="Esta página quebrou."
      text="O problema é do site, não seu. O resto continua funcionando."
    >
      <ButtonLink
        to="/"
        reloadDocument
      >
        Voltar ao início
      </ButtonLink>
    </MessageSection>
  )
}
