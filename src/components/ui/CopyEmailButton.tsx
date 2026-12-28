import type { ComponentProps } from 'react'

import { Button } from '@/components/ui/Button'
import { useCopyEmail, type CopyStatus } from '@/hooks/useCopyEmail'
import { showEmailPopover } from '@/utils/emailPopover'

import styles from './CopyEmailButton.module.scss'

const labels: Record<CopyStatus, string> = {
  idle: 'Copiar e-mail',
  copied: 'E-mail copiado',
  failed: 'Não copiou',
}

const announcements: Record<CopyStatus, string> = {
  idle: '',
  copied: 'E-mail copiado',
  failed: 'Não foi possível copiar.',
}

type CopyEmailButtonProps = Pick<ComponentProps<typeof Button>, 'variant' | 'size'>

export const CopyEmailButton = (props: CopyEmailButtonProps) => {
  const { status, copy } = useCopyEmail()

  const copyOrShowAddress = async () => {
    if (!(await copy())) showEmailPopover()
  }

  return (
    <>
      <Button
        {...props}
        onClick={copyOrShowAddress}
      >
        <span
          className={styles.label}
          data-widest={labels.copied}
        >
          {labels[status]}
        </span>
      </Button>
      <span
        role="status"
        className="visually-hidden"
      >
        {announcements[status]}
      </span>
    </>
  )
}
