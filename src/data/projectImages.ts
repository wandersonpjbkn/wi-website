import type { ProjectImage } from '../types/project'

const image =
  (width: number, height: number) =>
  (file: string, alt: string): ProjectImage => ({ src: `/images/projects/${file}.webp`, alt, width, height })

export const screen = image(1600, 1000)
export const phone = image(640, 1280)
// Parts of a screen, cut around the detail the text talks about.
export const bookFacts = image(940, 890)
export const phoneMessage = image(780, 940)
export const blogMessage = image(780, 590)
