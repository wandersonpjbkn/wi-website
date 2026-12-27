import { Link } from 'react-router'

import { findProject, nextProject } from '@/data/projects'
import { pageMeta } from '@/utils/pageMeta'

import type { Route } from './+types/ProjectPage'
import NotFoundPage, { meta as notFoundMeta } from './NotFoundPage'
import styles from './ProjectPage.module.scss'

export const meta = ({ params }: Route.MetaArgs) => {
  const project = findProject(params.slug)
  if (!project) return notFoundMeta()

  return pageMeta({
    title: project.name,
    description: project.summary,
    path: `/projetos/${project.slug}`,
  })
}

const ProjectPage = ({ params }: Route.ComponentProps) => {
  const project = findProject(params.slug)
  if (!project) return <NotFoundPage />

  const { slug, name, summary, stack, tone, cover } = project
  const next = nextProject(slug)

  return (
    <div className={`container ${styles.page}`}>
      <section
        className={styles.opening}
        style={{ background: `var(--${tone})` }}
      >
        <h1>{name}</h1>
        <p className={styles.summary}>{summary}</p>
        <p className={styles.stack}>{stack.join(' · ')}</p>
        <div className={styles[cover.kind]}>
          {cover.images.map(image => (
            <img
              key={image.src}
              {...image}
              alt={image.alt}
            />
          ))}
        </div>
      </section>
      {cover.note && <p className={styles.note}>{cover.note}</p>}

      <Link
        className={styles.next}
        style={{ background: `var(--${next.tone})` }}
        to={`/projetos/${next.slug}`}
      >
        <span>Próximo projeto</span>
        <strong>{next.name}</strong>
      </Link>
    </div>
  )
}

export default ProjectPage
