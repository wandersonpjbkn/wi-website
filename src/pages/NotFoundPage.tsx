import { MessageSection } from '@/components/sections/MessageSection'
import { ButtonLink } from '@/components/ui/Button'

export const meta = () => [{ title: 'Página não encontrada · wi studio' }, { name: 'robots', content: 'noindex' }]

const NotFoundPage = () => (
  <MessageSection
    title="Esta página não existe."
    text="O endereço pode ter mudado ou vindo incompleto."
  >
    <ButtonLink to="/#projetos">Ver os projetos</ButtonLink>
  </MessageSection>
)

export default NotFoundPage
