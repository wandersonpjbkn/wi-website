export type ProjectTone = 'blue' | 'lilac' | 'yellow' | 'pink'

export interface ProjectImage {
  src: string
  alt: string
  width: number
  height: number
}

/** One wide screen, or a row of phone screens. */
export interface ProjectCover {
  kind: 'screen' | 'phones'
  images: ProjectImage[]
  note?: string
}

export interface ProjectLink {
  url: string
  label: string
  note?: string
}

export interface Project {
  slug: string
  name: string
  summary: string
  stack: string[]
  tone: ProjectTone
  cover: ProjectCover
  link?: ProjectLink
}
