import { beforeEach, describe, expect, it, vi } from 'vitest'

const load = async () => {
  vi.resetModules()
  return import('@/utils/consent')
}

describe('consent', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.restoreAllMocks()
  })

  it('pede a escolha a quem ainda não decidiu', async () => {
    const { isNoticeOpen, isAnalyticsAccepted } = await load()

    expect(isNoticeOpen()).toBe(true)
    expect(isAnalyticsAccepted()).toBe(false)
  })

  it.each([
    ['accepted', true],
    ['rejected', false],
  ] as const)('lembra a escolha "%s" na visita seguinte', async (choice, accepted) => {
    ;(await load()).decide(choice)
    const { isNoticeOpen, isAnalyticsAccepted } = await load()

    expect(isNoticeOpen()).toBe(false)
    expect(isAnalyticsAccepted()).toBe(accepted)
  })

  it('trata valor desconhecido como falta de escolha', async () => {
    localStorage.setItem('consent', 'yes')

    expect((await load()).isNoticeOpen()).toBe(true)
  })

  it('reabre o aviso sem mexer na escolha até a pessoa decidir de novo', async () => {
    const { decide, reopenNotice, closeNotice, isNoticeOpen, isAnalyticsAccepted } = await load()
    decide('accepted')

    reopenNotice()
    expect(isNoticeOpen()).toBe(true)
    expect(isAnalyticsAccepted()).toBe(true)

    closeNotice()
    expect(isNoticeOpen()).toBe(false)
    expect(isAnalyticsAccepted()).toBe(true)
  })

  it('com o armazenamento bloqueado, a escolha vale para a visita', async () => {
    const blocked = () => {
      throw new DOMException('blocked', 'SecurityError')
    }
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked)
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked)
    const { decide, isNoticeOpen, isAnalyticsAccepted } = await load()
    expect(isNoticeOpen()).toBe(true)

    decide('accepted')

    expect(isNoticeOpen()).toBe(false)
    expect(isAnalyticsAccepted()).toBe(true)
  })
})
