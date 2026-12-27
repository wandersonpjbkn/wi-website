import { DecisionPanel } from '@/components/ui/DecisionPanel'
import type { CaseStudy } from '@/types/caseStudy'

import styles from './CaseStudySections.module.scss'

export const CaseStudySections = ({ study }: { study: CaseStudy }) => (
  <>
    <section className={styles.split}>
      <h2>O problema</h2>
      <p className={styles.problem}>{study.problem}</p>
    </section>

    <section className={styles.decisions}>
      <h2>O que decidi</h2>
      {study.decisions.map(decision => (
        <DecisionPanel
          key={decision.title}
          decision={decision}
        />
      ))}
    </section>

    <section className={styles.split}>
      <h2>O que mudou</h2>
      <p className={styles.result}>{study.result}</p>
    </section>

    <section className={styles.split}>
      <h2>{study.lookingBack.title}</h2>
      <p>{study.lookingBack.text}</p>
    </section>

    <section className={styles.split}>
      <h2>O que foi meu</h2>
      <p>{study.authorship}</p>
    </section>
  </>
)
