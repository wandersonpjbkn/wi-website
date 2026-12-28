import type { ProjectImage } from '../types/project'
import { cdnAsset } from '../utils/cdnAsset'

const image =
  (width: number, height: number) =>
  (file: string, alt: string): ProjectImage => ({ src: cdnAsset(`projects/${file}.webp`), alt, width, height })

export const screen = image(1600, 1000)
export const phone = image(640, 1280)
export const bookFacts = image(940, 890)
export const phoneMessage = image(780, 940)
export const blogMessage = image(780, 590)
