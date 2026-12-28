import { Button } from '@/components/ui/Button'
import { contact } from '@/data/contact'
import { EMAIL_POPOVER_ID } from '@/utils/emailPopover'

import styles from './EmailPopover.module.scss'

export const EmailPopover = () => (
  <div
    id={EMAIL_POPOVER_ID}
    popover="auto"
    className={styles.popover}
  >
    <p>Copie por aqui:</p>
    <a href={`mailto:${contact.email}`}>{contact.email}</a>
    <Button
      variant="secondary"
      size="small"
      popoverTarget={EMAIL_POPOVER_ID}
      popoverTargetAction="hide"
    >
      Fechar
    </Button>
  </div>
)
