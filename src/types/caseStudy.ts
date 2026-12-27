import type { ProjectImage, ProjectTone } from './project'

/** A phone or wide screen, or two names side by side: the one left out and the one chosen. */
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
  /** What I would do differently. */
  hindsight: string
  authorship: string
}
