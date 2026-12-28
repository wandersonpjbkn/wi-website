import { ButtonLink } from '@/components/ui/Button'
import { CopyEmailIconButton } from '@/components/ui/CopyEmailIconButton'
import { contact } from '@/data/contact'
import { whatsappUrl } from '@/utils/whatsappUrl'

import styles from './ContactSection.module.scss'

export const ContactSection = () => (
  <section className={`container ${styles.contact}`}>
    <h2>Tem um projeto?</h2>
    <p>Me conte o que é e em que ponto está.</p>
    <div className={styles.email}>
      <a href={`mailto:${contact.email}`}>Encaminhe no meu e-mail</a>
      <CopyEmailIconButton />
    </div>
    <div className={styles.divider}>ou</div>
    <div className={styles.actions}>
      <ButtonLink to={whatsappUrl(contact.phone)}>Conversar no WhatsApp</ButtonLink>
      <ButtonLink
        variant="secondary"
        to={contact.linkedin}
      >
        LinkedIn
      </ButtonLink>
    </div>
  </section>
)
