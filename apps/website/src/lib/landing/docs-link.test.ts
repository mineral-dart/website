import { describe, expect, it } from 'vitest'
import { docsHomeHref } from './docs-link'

describe('docsHomeHref', () => {
  it('points at the docs in the visitor locale', () => {
    expect(docsHomeHref('https://docs.mineral.dev/', 'en')).toBe('https://docs.mineral.dev/en/discover/')
    expect(docsHomeHref('https://docs.mineral.dev', 'fr')).toBe('https://docs.mineral.dev/fr/decouvrir/')
  })

  it('keeps a relative docs base', () => {
    expect(docsHomeHref('/', 'en')).toBe('/en/discover/')
  })
})
