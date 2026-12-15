import { cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useReducedMotion } from './use-reduced-motion'

const seen: boolean[] = []

function Probe() {
  seen.push(useReducedMotion())
  return null
}

function mockMatchMedia(matches: boolean) {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches,
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }))
}

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  seen.length = 0
})

describe('useReducedMotion', () => {
  it('is false on the first render even when the user prefers reduced motion', () => {
    mockMatchMedia(true)
    render(<Probe />)
    expect(seen[0]).toBe(false)
  })

  it('becomes true after mount when the user prefers reduced motion', () => {
    mockMatchMedia(true)
    render(<Probe />)
    expect(seen[seen.length - 1]).toBe(true)
  })

  it('stays false otherwise', () => {
    mockMatchMedia(false)
    render(<Probe />)
    expect(seen.every((value) => !value)).toBe(true)
  })
})
