import { ButtonLink } from '@/components/ui/Button'
import { clubPhoto } from '@/data/about'

import styles from './BackToScreenSection.module.scss'

export const BackToScreenSection = () => (
  <section className={`container ${styles.section}`}>
    <img
      {...clubPhoto}
      alt={clubPhoto.alt}
      loading="lazy"
    />
    <div>
      <h2>De volta à tela</h2>
      <p>Também ajudei a fundar um clube de leitura e fiz o catálogo dele. Nos livros, a tela dizia:</p>
      <div className={styles.talk}>
        <p>indicado por</p>
        <p>“mas eu não indiquei esse livro”</p>
      </div>
      <p>A resposta veio de um membro. No app inteiro, a palavra virou “mencionado por”.</p>
      <ButtonLink to="/projetos/ecos-literarios">Ver o caso do Ecos</ButtonLink>
    </div>
  </section>
)
