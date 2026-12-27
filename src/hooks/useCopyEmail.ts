import { useEffect, useState } from 'react'

import { contact } from '@/data/contact'

export type CopyStatus = 'idle' | 'copied' | 'failed'

const RESET_AFTER = 2500

export const useCopyEmail = () => {
  const [status, setStatus] = useState<CopyStatus>('idle')

  useEffect(() => {
    if (status === 'idle') return
    const timer = setTimeout(() => setStatus('idle'), RESET_AFTER)
    return () => clearTimeout(timer)
  }, [status])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }

  return { status, copy }
}
