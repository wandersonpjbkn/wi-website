import type { ComponentProps } from 'react'

import { Button } from '@/components/ui/Button'
import { CopyEmailIcon } from '@/components/ui/CopyEmailIcon'
import { CopyStatusMessage } from '@/components/ui/CopyStatusMessage'
import { useCopyEmail, type CopyStatus } from '@/hooks/useCopyEmail'

import styles from './CopyEmailButton.module.scss'

const labels: Record<CopyStatus, string> = {
  idle: 'Copiar e-mail',
  copied: 'E-mail copiado',
  failed: 'Não copiou',
}

interface CopyEmailButtonProps extends Pick<ComponentProps<typeof Button>, 'variant' | 'size'> {
  iconOnPhone?: boolean
}

export const CopyEmailButton = ({ iconOnPhone = false, ...props }: CopyEmailButtonProps) => {
  const { status, copy } = useCopyEmail()

  return (
    <>
      <Button
        {...props}
        onClick={copy}
      >
        {iconOnPhone && (
          <span className={styles.icon}>
            <CopyEmailIcon
              status={status}
              idle="mail"
            />
          </span>
        )}
        <span
          className={iconOnPhone ? `${styles.label} ${styles.hiddenOnPhone}` : styles.label}
          data-widest={labels.copied}
        >
          {labels[status]}
        </span>
      </Button>
      <CopyStatusMessage status={status} />
    </>
  )
}
