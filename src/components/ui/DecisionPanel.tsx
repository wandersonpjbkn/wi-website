import type { Decision, DecisionVisual } from '@/types/caseStudy'

import styles from './DecisionPanel.module.scss'

const Visual = ({ visual }: { visual: DecisionVisual }) => {
  if (visual.kind === 'words') {
    return (
      <dl className={styles.words}>
        <div className={styles.discarded}>
          <dt>Descartado</dt>
          <dd>{visual.discarded}</dd>
        </div>
        <div className={styles.chosen}>
          <dt>Escolhido</dt>
          <dd>{visual.chosen}</dd>
        </div>
      </dl>
    )
  }

  return (
    <div className={styles[visual.kind]}>
      <img
        {...visual.image}
        alt={visual.image.alt}
        loading="lazy"
      />
    </div>
  )
}

export const DecisionPanel = ({ decision }: { decision: Decision }) => (
  <article
    className={styles.panel}
    style={{ background: `var(--${decision.tone})` }}
  >
    <div className={styles.text}>
      <h3>{decision.title}</h3>
      <p>{decision.text}</p>
    </div>
    <Visual visual={decision.visual} />
  </article>
)
