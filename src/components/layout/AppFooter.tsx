import { Link } from 'react-router'

import { contact } from '@/data/contact'
import { reopenNotice } from '@/utils/consent'
import { gtmId } from '@/utils/tagManager'

import styles from './AppFooter.module.scss'

export const AppFooter = () => (
  <footer className={styles.footer}>
    <div className={`container ${styles.content}`}>
      <p>
        wi studio · web idea studio
        <br />
        CNPJ 44.669.574/0001-22 · Santa Bárbara d’Oeste, SP
      </p>
      <ul className={styles.links}>
        <li>
          <a href={contact.linkedin}>LinkedIn</a>
        </li>
        <li>
          <a href={contact.github}>GitHub</a>
        </li>
        <li>
          <Link to="/privacidade">Privacidade</Link>
        </li>
        {gtmId && (
          <li>
            <button
              type="button"
              onClick={reopenNotice}
            >
              Preferências de cookies
            </button>
          </li>
        )}
        <li>Feito em React.</li>
      </ul>
    </div>
  </footer>
)
