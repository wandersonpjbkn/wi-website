import { BackToScreenSection } from '@/components/sections/BackToScreenSection'
import { OffScreenSection } from '@/components/sections/OffScreenSection'
import { career, portrait, principles } from '@/data/about'
import { pageMeta } from '@/utils/pageMeta'

import styles from './AboutPage.module.scss'

export const meta = () =>
  pageMeta({
    title: 'Sobre',
    description: 'Quem é Wanderson P Jesus, como trabalha e por onde passou desde 2015.',
    path: '/sobre',
    image: 'home',
  })

const AboutPage = () => (
  <>
    <section className={`container ${styles.intro}`}>
      <h1>Sou Wanderson P Jesus.</h1>
      <p>
        Comecei em 2015, cuidando de sites, hospedagens e do que mais aparecesse. De lá para cá passei por lojas
        virtuais, uma plataforma de vídeo e uma fintech.
      </p>
      <img
        {...portrait}
        alt={portrait.alt}
      />
      <p>
        Mais de uma vez fui o único front-end do time, sem designer por perto. Nessas horas alguém precisa decidir o que
        a tela mostra quando não há nada para mostrar. Fui essa pessoa tantas vezes que peguei gosto.
      </p>
      <p>
        No meio do caminho me formei em Psicologia e fiz um MBA em UX Research. As duas formações me deixaram mais
        desconfiado de respostas rápidas, principalmente das minhas.
      </p>
      <p>
        Sigo estudando o que há de novo em design e tecnologia no Nielsen Norman Group, no daily.dev e em outros canais.
      </p>
    </section>

    <section className={`container ${styles.section}`}>
      <h2>Como trabalho</h2>
      <div className={styles.principles}>
        {principles.map(({ title, text }) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>

    <section className={`container ${styles.section}`}>
      <h2 id="trajetoria">Por onde passei</h2>
      <table
        className={styles.career}
        aria-labelledby="trajetoria"
      >
        <thead className="visually-hidden">
          <tr>
            <th scope="col">Período</th>
            <th scope="col">Onde</th>
            <th scope="col">O quê</th>
          </tr>
        </thead>
        <tbody>
          {career.map(({ period, company, role }) => (
            <tr key={company}>
              <td>{period}</td>
              <th scope="row">{company}</th>
              <td>{role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>

    <OffScreenSection />
    <BackToScreenSection />
  </>
)

export default AboutPage
