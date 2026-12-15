import { act, cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { useLocale } from './use-locale'

function Probe() {
  return <span data-testid="locale">{useLocale()}</span>
}

function setCookie(value: string) {
  document.cookie = `locale=${value}; path=/`
}

afterEach(() => {
  cleanup()
  document.cookie = 'locale=; path=/; max-age=0'
})

describe('useLocale', () => {
  it('reads the locale cookie first', () => {
    setCookie('fr')
    render(<Probe />)
    expect(screen.getByTestId('locale').textContent).toBe('fr')
  })

  it('falls back to en without cookie in an en browser', () => {
    render(<Probe />)
    expect(screen.getByTestId('locale').textContent).toBe('en')
  })

  it('switches when locale:change is dispatched', () => {
    render(<Probe />)
    act(() => {
      window.dispatchEvent(new CustomEvent('locale:change', { detail: { locale: 'fr' } }))
    })
    expect(screen.getByTestId('locale').textContent).toBe('fr')
  })

  it('ignores unsupported locales', () => {
    render(<Probe />)
    act(() => {
      window.dispatchEvent(new CustomEvent('locale:change', { detail: { locale: 'de' } }))
    })
    expect(screen.getByTestId('locale').textContent).toBe('en')
  })
})
