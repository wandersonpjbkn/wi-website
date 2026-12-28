import type { ComponentProps } from 'react'

import styles from './ExternalLink.module.scss'

export const ExternalLink = ({ children, ...props }: Omit<ComponentProps<'a'>, 'className'>) => (
  <a
    className={styles.link}
    {...props}
  >
    {children}
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
    >
      <path d="M5 3h8v8M13 3 3 13" />
    </svg>
  </a>
)
