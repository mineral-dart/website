import { afterEach, describe, expect, it, vi } from 'vitest'
import { applyTheme, resolveTheme, watchSystemTheme } from './theme'

function mockMatchMedia(matches: boolean) {
  let listener: (() => void) | undefined
  const mq = {
    matches,
    addEventListener: vi.fn((_: string, cb: () => void) => {
      listener = cb
    }),
    removeEventListener: vi.fn(),
  }
  vi.stubGlobal('matchMedia', vi.fn(() => mq))
  return { mq, fire: () => listener?.() }
}

afterEach(() => {
  vi.unstubAllGlobals()
  document.documentElement.classList.remove('dark')
  document.cookie = 'theme=;path=/;max-age=0'
})

describe('resolveTheme', () => {
  it('follows the OS when theme is system', () => {
    expect(resolveTheme('system', true)).toBe('dark')
    expect(resolveTheme('system', false)).toBe('light')
  })

  it('ignores the OS for explicit themes', () => {
    expect(resolveTheme('light', true)).toBe('light')
    expect(resolveTheme('dark', false)).toBe('dark')
  })
})

describe('applyTheme', () => {
  it('toggles the dark class from the OS preference', () => {
    mockMatchMedia(true)
    applyTheme('system')
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    applyTheme('light')
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })

  it('records the chosen theme on <html data-theme> for the header icon', () => {
    mockMatchMedia(false)
    applyTheme('dark')
    expect(document.documentElement.dataset.theme).toBe('dark')
    applyTheme('system')
    expect(document.documentElement.dataset.theme).toBe('system')
  })
})

describe('watchSystemTheme', () => {
  it('calls back on a media query change and stops after unsubscribe', () => {
    const { mq, fire } = mockMatchMedia(false)
    const onChange = vi.fn()
    const stop = watchSystemTheme(onChange)
    fire()
    expect(onChange).toHaveBeenCalledTimes(1)
    stop()
    expect(mq.removeEventListener).toHaveBeenCalled()
  })
})
