import { offScreenPhotos } from '@/data/about'

import styles from './OffScreenSection.module.scss'

export const OffScreenSection = () => (
  <section className={`container ${styles.section}`}>
    <h2>Fora da tela</h2>
    <p>
      Corro, faço origamis, principalmente flores, me arrisco no patins, vou a shows e museus e trabalho em eventos da
      região.
    </p>
    <div className={styles.spread}>
      {offScreenPhotos.map(photo => (
        <img
          key={photo.src}
          {...photo}
          alt={photo.alt}
          loading="lazy"
        />
      ))}
    </div>
  </section>
)
