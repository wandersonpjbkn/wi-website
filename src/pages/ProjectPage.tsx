import { Link } from 'react-router'

import { CaseStudySections } from '@/components/sections/CaseStudySections'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { caseStudies } from '@/data/caseStudies'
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
    image: project.slug,
  })
}

const ProjectPage = ({ params }: Route.ComponentProps) => {
  const project = findProject(params.slug)
  if (!project) return <NotFoundPage />

  const { slug, name, summary, stack, tone, cover, link } = project
  const next = nextProject(slug)
  const study = caseStudies[slug]

  return (
    <div className={`container ${styles.page}`}>
      <section
        className={styles.opening}
        style={{ background: `var(--${tone})` }}
      >
        <h1>{name}</h1>
        <p className={styles.summary}>{summary}</p>
        <dl className={styles.facts}>
          {study && (
            <>
              <div>
                <dt>Papel</dt>
                <dd>{study.role}</dd>
              </div>
              <div>
                <dt>Período</dt>
                <dd>{study.period}</dd>
              </div>
            </>
          )}
          <div>
            <dt>Stack</dt>
            <dd>{stack.join(' · ')}</dd>
          </div>
        </dl>
        {link && (
          <div className={styles.link}>
            <ExternalLink
              href={link.url}
              rel={link.nofollow ? 'nofollow' : undefined}
            >
              {name}
            </ExternalLink>
            {link.note && <p>{link.note}</p>}
          </div>
        )}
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

      {study && <CaseStudySections study={study} />}

      {next ? (
        <Link
          className={styles.next}
          style={{ background: `var(--${next.tone})` }}
          to={`/projetos/${next.slug}`}
        >
          <span>Próximo projeto</span>
          <strong>{next.name}</strong>
        </Link>
      ) : (
        <Link
          className={styles.next}
          style={{ background: 'var(--yellow)' }}
          to="/sobre"
        >
          <strong>Mais sobre mim</strong>
        </Link>
      )}
    </div>
  )
}

export default ProjectPage
