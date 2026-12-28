import { CopyEmailIcon } from '@/components/ui/CopyEmailIcon'
import { CopyStatusMessage } from '@/components/ui/CopyStatusMessage'
import { useCopyEmail } from '@/hooks/useCopyEmail'

import styles from './CopyEmailIconButton.module.scss'

export const CopyEmailIconButton = () => {
  const { status, copy } = useCopyEmail()

  return (
    <>
      <button
        type="button"
        className={styles.button}
        aria-label="Copiar e-mail"
        title="Copiar e-mail"
        onClick={copy}
      >
        <CopyEmailIcon
          status={status}
          idle="copy"
        />
      </button>
      <CopyStatusMessage status={status} />
    </>
  )
}
