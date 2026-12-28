import { afterEach, describe, expect, it, vi } from 'vitest'

import { cdnAsset } from '@/utils/cdnAsset'

describe('cdnAsset', () => {
  afterEach(() => vi.unstubAllEnvs())

  it.each(['https://cdn.example.com', 'https://cdn.example.com/'])('monta o endereço a partir de %s', url => {
    vi.stubEnv('VITE_CDN_URL', url)
    expect(cdnAsset('share/home.jpg')).toBe('https://cdn.example.com/share/home.jpg')
  })
})
