import type { ReactNode } from 'react'

import styles from './MessageSection.module.scss'

interface MessageSectionProps {
  title: string
  text: string
  children: ReactNode
}

export const MessageSection = ({ title, text, children }: MessageSectionProps) => (
  <section className={`container ${styles.message}`}>
    <h1>{title}</h1>
    <p>{text}</p>
    {children}
  </section>
)
