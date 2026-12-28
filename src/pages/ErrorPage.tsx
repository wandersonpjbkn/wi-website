import { MessageSection } from '@/components/sections/MessageSection'
import { ButtonLink } from '@/components/ui/Button'

export const ErrorPage = () => (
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
