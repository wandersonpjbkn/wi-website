import type { ComponentProps } from 'react'

import { Button } from '@/components/ui/Button'
import { useCopyEmail, type CopyStatus } from '@/hooks/useCopyEmail'

const labels: Record<CopyStatus, string> = {
  idle: 'Copiar e-mail',
  copied: 'E-mail copiado',
  failed: 'Não copiou',
}

const announcements: Record<CopyStatus, string> = {
  idle: '',
  copied: 'E-mail copiado',
  failed: 'Não foi possível copiar. O e-mail está escrito no fim da página.',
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
        {labels[status]}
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
