import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { useCopyEmail } from '@/hooks/useCopyEmail'

const mockClipboard = (writeText: () => Promise<void>) => vi.stubGlobal('navigator', { clipboard: { writeText } })

describe('useCopyEmail', () => {
  beforeEach(() => void vi.useFakeTimers())
  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it('copia o e-mail configurado e volta ao estado inicial depois de um tempo', async () => {
    const writeText = vi.fn(() => Promise.resolve())
    mockClipboard(writeText)
    const { result } = renderHook(() => useCopyEmail())

    await act(() => result.current.copy())
    expect(writeText).toHaveBeenCalledWith('contato@example.com')
    expect(result.current.status).toBe('copied')

    act(() => void vi.advanceTimersByTime(2500))
    expect(result.current.status).toBe('idle')
  })

  it('copiar de novo renova o tempo do aviso', async () => {
    mockClipboard(() => Promise.resolve())
    const { result } = renderHook(() => useCopyEmail())

    await act(() => result.current.copy())
    act(() => void vi.advanceTimersByTime(2000))
    await act(() => result.current.copy())
    act(() => void vi.advanceTimersByTime(2000))
    expect(result.current.status).toBe('copied')

    act(() => void vi.advanceTimersByTime(500))
    expect(result.current.status).toBe('idle')
  })

  it('avisa quando o navegador não deixa copiar', async () => {
    mockClipboard(() => Promise.reject(new Error('denied')))
    const { result } = renderHook(() => useCopyEmail())

    await act(() => result.current.copy())
    expect(result.current.status).toBe('failed')
  })

  it('avisa quando o navegador não tem área de transferência', async () => {
    vi.stubGlobal('navigator', {})
    const { result } = renderHook(() => useCopyEmail())

    await act(() => result.current.copy())
    expect(result.current.status).toBe('failed')
  })
})
