import { Link } from 'react-router'

import type { Project } from '@/types/project'

import styles from './ProjectCard.module.scss'

interface ProjectCardProps {
  project: Project
  size?: 'narrow' | 'wide' | 'full'
}

export const ProjectCard = ({ project, size = 'narrow' }: ProjectCardProps) => {
  const { slug, name, summary, stack, tone, cover } = project

  return (
    <article
      className={`${styles.card} ${styles[size]}`}
      style={{ background: `var(--${tone})` }}
    >
      <div className={styles.text}>
        <h3>
          <Link
            className={styles.link}
            to={`/projetos/${slug}`}
          >
            {name}
          </Link>
        </h3>
        <p className={styles.summary}>{summary}</p>
        <p className={styles.stack}>{stack.join(' · ')}</p>
      </div>

      <div className={styles.cover}>
        <div className={styles[cover.kind]}>
          {cover.images.map(image => (
            <img
              key={image.src}
              {...image}
              alt={image.alt}
            />
          ))}
        </div>
      </div>
    </article>
  )
}
