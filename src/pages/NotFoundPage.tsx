import { ButtonLink } from '@/components/ui/Button'

import styles from './NotFoundPage.module.scss'

export const meta = () => [{ title: 'Página não encontrada · wi studio' }, { name: 'robots', content: 'noindex' }]

const NotFoundPage = () => (
  <section className={`container ${styles.page}`}>
    <h1>Esta página não existe.</h1>
    <p>O endereço pode ter mudado ou vindo incompleto.</p>
    <ButtonLink to="/#projetos">Ver os projetos</ButtonLink>
  </section>
)

export default NotFoundPage
