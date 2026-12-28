import type { CopyStatus } from '@/hooks/useCopyEmail'

import styles from './CopyEmailIcon.module.scss'

const paths = {
  copy: 'M6 6h8v8H6zM10 6V2H2v8h4',
  mail: 'M1.5 3h13v10h-13zM1.5 3.5 8 9l6.5-5.5',
  done: 'm2.5 8.5 3.5 3.5 7.5-8',
}

interface CopyEmailIconProps {
  status: CopyStatus
  idle: 'copy' | 'mail'
}

export const CopyEmailIcon = ({ status, idle }: CopyEmailIconProps) => (
  <svg
    className={styles.icon}
    viewBox="0 0 16 16"
    aria-hidden="true"
  >
    <path d={paths[status === 'copied' ? 'done' : idle]} />
  </svg>
)
