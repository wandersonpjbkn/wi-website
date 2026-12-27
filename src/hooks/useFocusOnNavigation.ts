import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'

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
