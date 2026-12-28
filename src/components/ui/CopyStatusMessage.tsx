import type { CopyStatus } from '@/hooks/useCopyEmail'

const messages: Record<CopyStatus, string> = {
  idle: '',
  copied: 'E-mail copiado',
  failed: 'Não foi possível copiar.',
}

export const CopyStatusMessage = ({ status }: { status: CopyStatus }) => (
  <span
    role="status"
    className="visually-hidden"
  >
    {messages[status]}
  </span>
)
