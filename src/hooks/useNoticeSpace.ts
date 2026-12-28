import { useEffect, type RefObject } from 'react'

const HEIGHT_VAR = '--notice-height'
const FOCUS_GAP = 16

export const useNoticeSpace = (notice: RefObject<HTMLElement | null>) => {
  useEffect(() => {
    const element = notice.current
    if (!element) return
    const root = document.documentElement

    const observer = new ResizeObserver(() => {
      root.style.setProperty(HEIGHT_VAR, `${Math.ceil(innerHeight - element.getBoundingClientRect().top)}px`)
    })
    observer.observe(element)

    const uncover = ({ target }: FocusEvent) => {
      if (!(target instanceof HTMLElement) || element.contains(target) || target.closest('[popover]')) return
      const focused = target.getBoundingClientRect()
      const covered = element.getBoundingClientRect()
      if (focused.bottom > covered.top && focused.top < covered.bottom) {
        scrollBy({ top: focused.bottom - covered.top + FOCUS_GAP, behavior: 'instant' })
      }
    }
    document.addEventListener('focusin', uncover)

    return () => {
      observer.disconnect()
      document.removeEventListener('focusin', uncover)
      root.style.removeProperty(HEIGHT_VAR)
    }
  }, [notice])
}
