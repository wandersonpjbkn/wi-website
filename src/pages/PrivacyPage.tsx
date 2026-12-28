import { pageMeta } from '@/utils/pageMeta'

import styles from './PrivacyPage.module.scss'

export const meta = () =>
  pageMeta({
    title: 'Privacidade',
    description: 'O que este site registra, por quanto tempo e como mudar a sua escolha sobre cookies.',
    path: '/privacidade',
    image: 'home',
  })

const PrivacyPage = () => (
  <article className={`container ${styles.privacy}`}>
    <h1>Privacidade</h1>
    <p>Este site funciona sem cookies. Os de análise só entram se você aceitar.</p>

    <h2>O que é registrado</h2>
    <p>
      Com o seu aceite, o Google Tag Manager carrega ferramentas de análise do Google. Elas registram as páginas
      visitadas, a origem da visita, o tipo de aparelho e o clique no botão do WhatsApp. Uso isso para entender o que
      funciona no site.
    </p>
    <p>Os dados são processados pelo Google. Os cookies de anúncio ficam sempre desligados.</p>
    <p>A sua escolha fica guardada no seu navegador.</p>

    <h2>Por quanto tempo</h2>
    <p>Os cookies de análise duram até dois anos ou até você recusar.</p>

    <h2>Como mudar de ideia</h2>
    <p>
      Use “Preferências de cookies”, no rodapé de qualquer página. Se você recusar, os cookies de análise são apagados
      deste navegador.
    </p>

    <h2>Seus direitos</h2>
    <p>
      A LGPD garante que você saiba o que existe sobre você e peça correção ou exclusão. O responsável pelos dados sou
      eu, Wanderson P Jesus, e o contato está logo abaixo.
    </p>
    <p>Atualizada em 28 de dezembro de 2026.</p>
  </article>
)

export default PrivacyPage
