import { contact } from '@/data/contact'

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
          Feito em React, com <a href={contact.repository}>código aberto</a>
        </li>
      </ul>
    </div>
  </footer>
)
