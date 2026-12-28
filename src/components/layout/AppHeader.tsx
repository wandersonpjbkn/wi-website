import { Link, NavLink } from 'react-router'

import { CopyEmailButton } from '@/components/ui/CopyEmailButton'

import styles from './AppHeader.module.scss'

export const AppHeader = () => (
  <header className={`container ${styles.header}`}>
    <Link
      className={styles.brand}
      to="/"
    >
      wi studio
    </Link>
    <nav
      className={styles.nav}
      aria-label="Principal"
    >
      <Link to="/#projetos">Projetos</Link>
      <NavLink to="/sobre">Sobre</NavLink>
      <CopyEmailButton
        size="small"
        iconOnPhone
      />
    </nav>
  </header>
)
