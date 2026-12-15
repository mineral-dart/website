import { describe, expect, it } from 'vitest'
import { siteFooterLabels, siteHeaderLabels, siteHeaderLinks } from './site-header'

describe('siteHeaderLinks', () => {
  it('builds the cross-app links from the app URLs', () => {
    const links = siteHeaderLinks({ website: 'https://mineral.dev', docs: 'https://docs.mineral.dev/', blog: 'https://blog.mineral.dev' }, 'fr')
    expect(links.home).toBe('https://mineral.dev')
    expect(links.docs).toBe('https://docs.mineral.dev/')
    expect(links.guide).toBe('https://docs.mineral.dev/fr/guides/')
    expect(links.quickstart).toBe('https://docs.mineral.dev/fr/decouvrir/demarrage-rapide/')
    expect(links.blog).toBe('https://blog.mineral.dev')
  })

  it('points the quickstart link at the docs page in the page locale', () => {
    const urls = { docs: 'https://docs.mineral.dev' }
    expect(siteHeaderLinks(urls, 'en').quickstart).toBe('https://docs.mineral.dev/en/discover/quickstart/')
    expect(siteHeaderLinks(urls, 'fr').quickstart).toBe('https://docs.mineral.dev/fr/decouvrir/demarrage-rapide/')
  })

  it('points the guide link at the guides section, not the docs root', () => {
    const urls = { docs: 'https://docs.mineral.dev' }
    expect(siteHeaderLinks(urls, 'en').guide).toBe('https://docs.mineral.dev/en/guides/')
    expect(siteHeaderLinks(urls, 'fr').guide).toBe('https://docs.mineral.dev/fr/guides/')
    expect(siteHeaderLinks(urls, 'en').guide).not.toBe(siteHeaderLinks(urls, 'en').docs)
  })

  it('uses the English quickstart for other or missing locales', () => {
    expect(siteHeaderLinks({}, 'de').quickstart).toBe('/en/discover/quickstart/')
    expect(siteHeaderLinks().quickstart).toBe('/en/discover/quickstart/')
  })

  it('falls back to same-origin paths without overrides', () => {
    const links = siteHeaderLinks()
    expect(links.home).toBe('/')
    expect(links.guide).toBe('/en/guides/')
  })
})

describe('siteHeaderLabels', () => {
  it('has French and English labels, English by default', () => {
    expect(siteHeaderLabels('fr').getStarted).toBe('Démarrer')
    expect(siteHeaderLabels('en').getStarted).toBe('Get started')
    expect(siteHeaderLabels('de')).toEqual(siteHeaderLabels('en'))
  })
})

describe('siteFooterLabels', () => {
  it('matches the landing footer text', () => {
    expect(siteFooterLabels('fr')).toEqual({ copyright: '© 2026 Mineral · MIT', tagline: 'Taillé en Dart' })
    expect(siteFooterLabels('en').tagline).toBe('Cut in Dart')
  })
})
