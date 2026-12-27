import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'

/** Moves focus to the new page, as a full page load would. The first page keeps the browser's own focus. */
export const useFocusOnNavigation = <T extends HTMLElement>() => {
  const target = useRef<T>(null)
  const { pathname } = useLocation()
  const previousPath = useRef(pathname)

  useEffect(() => {
    if (previousPath.current === pathname) return
    previousPath.current = pathname
    target.current?.focus({ preventScroll: true })
  }, [pathname])

  return target
}
