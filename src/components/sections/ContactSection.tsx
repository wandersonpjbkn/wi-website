import { ButtonLink } from '@/components/ui/Button'
import { CopyEmailButton } from '@/components/ui/CopyEmailButton'
import { contact } from '@/data/contact'

import styles from './ContactSection.module.scss'

export const ContactSection = () => (
  <section className={`container ${styles.contact}`}>
    <h2>Tem algo em construção?</h2>
    <p>Me conte o que é e em que ponto está.</p>
    <a
      className={styles.email}
      href={`mailto:${contact.email}`}
    >
      {contact.email}
    </a>
    <div className={styles.actions}>
      <CopyEmailButton />
      <ButtonLink
        variant="secondary"
        to={contact.linkedin}
      >
        LinkedIn
      </ButtonLink>
    </div>
  </section>
)
