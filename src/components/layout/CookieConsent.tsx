import { useEffect, useRef, useSyncExternalStore } from 'react'
import { Link } from 'react-router'

import { Button } from '@/components/ui/Button'
import { useNoticeSpace } from '@/hooks/useNoticeSpace'
import {
  closeNotice,
  type ConsentChoice,
  decide,
  getReopenRequests,
  hasDecided,
  isAnalyticsAccepted,
  isNoticeOpen,
  subscribe,
  watchOtherTabs,
} from '@/utils/consent'
import { gtmId, loadTagManager, unloadTagManager } from '@/utils/tagManager'

import styles from './CookieConsent.module.scss'

const applyChoice = () => (isAnalyticsAccepted() ? loadTagManager() : unloadTagManager())

const choose = (choice: ConsentChoice) => {
  decide(choice)
  applyChoice()
}

const dismiss = () => (hasDecided() ? closeNotice() : choose('rejected'))

const Notice = () => {
  const notice = useRef<HTMLElement>(null)
  const reopenRequests = useSyncExternalStore(subscribe, getReopenRequests)
  useNoticeSpace(notice)

  useEffect(() => {
    const element = notice.current
    const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && dismiss()
    element?.addEventListener('keydown', onKeyDown)
    return () => element?.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    if (!reopenRequests) return
    const opener = document.activeElement
    notice.current?.focus()
    return () => {
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true })
    }
  }, [reopenRequests])

  return (
    <section
      ref={notice}
      className={styles.notice}
      aria-label="Aviso de cookies"
      tabIndex={-1}
    >
      <p>
        Posso usar cookies de análise? Eles me mostram como o site é usado, e ele funciona igual sem eles.{' '}
        <Link to="/privacidade">Saiba mais</Link>
      </p>
      <div className={styles.actions}>
        <Button
          variant="secondary"
          size="small"
          onClick={() => choose('rejected')}
        >
          Recusar
        </Button>
        <Button
          variant="secondary"
          size="small"
          onClick={() => choose('accepted')}
        >
          Aceitar
        </Button>
      </div>
    </section>
  )
}

export const CookieConsent = () => {
  const open = useSyncExternalStore(subscribe, isNoticeOpen, () => false)

  useEffect(() => {
    applyChoice()
    return watchOtherTabs(applyChoice)
  }, [])

  return gtmId && open ? <Notice /> : null
}
