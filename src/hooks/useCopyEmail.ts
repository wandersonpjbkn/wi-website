import { useEffect, useState } from 'react'

import { contact } from '@/data/contact'

export type CopyStatus = 'idle' | 'copied' | 'failed'

const RESET_AFTER = 2500

export const useCopyEmail = () => {
  const [result, setResult] = useState<{ status: CopyStatus }>({ status: 'idle' })

  useEffect(() => {
    if (result.status === 'idle') return
    const timer = setTimeout(() => setResult({ status: 'idle' }), RESET_AFTER)
    return () => clearTimeout(timer)
  }, [result])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setResult({ status: 'copied' })
      return true
    } catch {
      setResult({ status: 'failed' })
      return false
    }
  }

  return { status: result.status, copy }
}
