import type { ProjectImage, ProjectTone } from './project'

export type DecisionVisual =
  { kind: 'phone' | 'screen'; image: ProjectImage } | { kind: 'words'; discarded: string; chosen: string }

export interface Decision {
  title: string
  text: string
  tone: ProjectTone
  visual: DecisionVisual
}

export interface CaseStudy {
  role: string
  period: string
  problem: string
  decisions: Decision[]
  result: string
  lookingBack: { title: 'O que eu faria diferente' | 'O próximo passo'; text: string }
}
