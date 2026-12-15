import { describe, expect, it } from 'vitest'
import { docsHomeHref, docsPageHref } from './docs-link'

describe('docsHomeHref', () => {
  it('points at the docs in the visitor locale', () => {
    expect(docsHomeHref('https://docs.mineral.dev/', 'en')).toBe('https://docs.mineral.dev/en/discover/')
    expect(docsHomeHref('https://docs.mineral.dev', 'fr')).toBe('https://docs.mineral.dev/fr/decouvrir/')
  })

  it('keeps a relative docs base', () => {
    expect(docsHomeHref('/', 'en')).toBe('/en/discover/')
  })
})

describe('docsPageHref', () => {
  it('maps each page to its URL in the visitor locale', () => {
    expect(docsPageHref('/', 'en', 'testing')).toBe('/en/tooling/testing/')
    expect(docsPageHref('/', 'fr', 'testing')).toBe('/fr/outillage/tests/')
    expect(docsPageHref('/', 'en', 'cache')).toBe('/en/tooling/cache/')
    expect(docsPageHref('/', 'fr', 'cache')).toBe('/fr/outillage/cache/')
    expect(docsPageHref('/', 'en', 'serverOrPrivate')).toBe('/en/guides/events/server-or-private/')
    expect(docsPageHref('/', 'fr', 'serverOrPrivate')).toBe('/fr/guides/events/serveur-ou-prive/')
    expect(docsPageHref('https://docs.mineral.dev/', 'en', 'deployment')).toBe('https://docs.mineral.dev/en/deployment/')
    expect(docsPageHref('https://docs.mineral.dev', 'fr', 'deployment')).toBe('https://docs.mineral.dev/fr/deploiement/')
  })
})
