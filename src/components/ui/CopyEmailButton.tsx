import type { ComponentProps } from 'react'

import { Button } from '@/components/ui/Button'
import { CopyStatusMessage } from '@/components/ui/CopyStatusMessage'
import { useCopyEmail, type CopyStatus } from '@/hooks/useCopyEmail'

import styles from './CopyEmailButton.module.scss'

const labels: Record<CopyStatus, string> = {
  idle: 'Copiar e-mail',
  copied: 'E-mail copiado',
  failed: 'Não copiou',
}

type CopyEmailButtonProps = Pick<ComponentProps<typeof Button>, 'variant' | 'size'>

export const CopyEmailButton = (props: CopyEmailButtonProps) => {
  const { status, copy } = useCopyEmail()

  return (
    <>
      <Button
        {...props}
        onClick={copy}
      >
        <span
          className={styles.label}
          data-widest={labels.copied}
        >
          {labels[status]}
        </span>
      </Button>
      <CopyStatusMessage status={status} />
    </>
  )
}
