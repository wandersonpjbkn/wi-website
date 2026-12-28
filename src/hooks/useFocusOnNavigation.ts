import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'

export const useFocusOnNavigation = <T extends HTMLElement>() => {
  const target = useRef<T>(null)
  const { pathname, hash, key } = useLocation()
  const previous = useRef({ pathname, key })

  useEffect(() => {
    const { pathname: previousPath, key: previousKey } = previous.current
    if (previousKey === key) return
    previous.current = { pathname, key }

    const anchor = hash ? document.getElementById(hash.slice(1)) : null
    if (anchor) anchor.focus({ preventScroll: true })
    else if (previousPath !== pathname) target.current?.focus({ preventScroll: true })
  }, [pathname, hash, key])

  return target
}
