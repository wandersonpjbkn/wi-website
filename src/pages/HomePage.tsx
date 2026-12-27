import { ButtonLink } from '@/components/ui/Button'
import { CopyEmailButton } from '@/components/ui/CopyEmailButton'
import { ProjectCard } from '@/components/ui/ProjectCard'
import { projects } from '@/data/projects'
import { pageMeta } from '@/utils/pageMeta'

import styles from './HomePage.module.scss'

export const meta = () =>
  pageMeta({
    title: 'Wanderson P Jesus, desenvolvedor front-end',
    description:
      'Portfólio de Wanderson P Jesus, desenvolvedor front-end formado em Psicologia. Projetos em Vue e React.',
    path: '/',
    image: 'home',
  })

// Two cards share the first row and the third takes the next one.
const sizes = ['wide', 'narrow', 'full'] as const

const HomePage = () => (
  <>
    <section className={`container ${styles.hero}`}>
      <h1>Desenvolvo interfaces de produto, do diagnóstico ao código.</h1>
      <div className={styles.row}>
        <p>
          Sou Wanderson P Jesus. Trabalho com web desde 2015 e tenho um carinho especial pelas telas que ninguém põe no
          portfólio: o erro, a lista vazia, o Wi-Fi que caiu.
        </p>
        <div className={styles.actions}>
          <ButtonLink to="/#projetos">Ver projetos</ButtonLink>
          <CopyEmailButton variant="secondary" />
        </div>
      </div>
    </section>

    <section
      id="projetos"
      className="container"
      aria-labelledby="projetos-titulo"
    >
      <h2
        id="projetos-titulo"
        className="visually-hidden"
      >
        Projetos
      </h2>
      <div className={styles.grid}>
        {projects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            size={sizes[index % sizes.length]}
          />
        ))}
      </div>
    </section>

    <section className={`container ${styles.about}`}>
      <div className={styles.panel}>
        <h2>Não leio mentes</h2>
        <div className={styles.row}>
          <p>
            Sou formado em Psicologia, e a pergunta sempre aparece. Como não leio, prefiro perguntar antes de desenhar.
          </p>
          <ButtonLink
            variant="secondary"
            to="/sobre"
          >
            Mais sobre mim
          </ButtonLink>
        </div>
      </div>
    </section>
  </>
)

export default HomePage
