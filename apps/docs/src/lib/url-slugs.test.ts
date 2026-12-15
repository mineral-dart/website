import { describe, expect, it } from 'vitest'
import { EN_URL_SLUGS, localizeSegments, urlPathFromFile } from './url-slugs'

describe('localizeSegments', () => {
  it('translates the section and every page segment for English', () => {
    expect(localizeSegments('en', ['decouvrir', 'demarrage-rapide'])).toEqual(['discover', 'quickstart'])
    expect(localizeSegments('en', ['guides', 'commandes', 'sous-commandes'])).toEqual(['guides', 'commands', 'subcommands'])
    expect(localizeSegments('en', ['outillage', 'hmr'])).toEqual(['tooling', 'hot-reload'])
  })

  it('keeps the file segments for French and for locales without a table', () => {
    expect(localizeSegments('fr', ['outillage', 'hmr'])).toEqual(['outillage', 'hmr'])
    expect(localizeSegments('de', ['outillage', 'hmr'])).toEqual(['outillage', 'hmr'])
  })

  it('falls back to the file segment when a path has no entry', () => {
    expect(localizeSegments('en', ['outillage', 'inconnu'])).toEqual(['tooling', 'inconnu'])
    expect(localizeSegments('en', ['inconnu', 'hmr'])).toEqual(['inconnu', 'hmr'])
  })

  it('looks segments up by their full French path, not by name alone', () => {
    // "hmr" is only known under outillage; under guides it stays as is.
    expect(localizeSegments('en', ['guides', 'hmr'])).toEqual(['guides', 'hmr'])
  })

  it('has exactly one English slug per French section, folder and page', () => {
    const files = Object.keys(import.meta.glob('../content/docs/*/default/fr/**/*.mdx'))
    const paths = new Set<string>()
    for (const file of files) {
      const [project, , , ...segments] = file.replace('../content/docs/', '').replace(/\.mdx$/, '').split('/')
      const parts = [project, ...segments.filter((s) => s !== 'index')]
      parts.forEach((_, i) => paths.add(parts.slice(0, i + 1).join('/')))
    }
    expect(Object.keys(EN_URL_SLUGS).sort()).toEqual([...paths].sort())
    expect(Object.values(EN_URL_SLUGS).every((slug) => /^[a-z0-9-]+$/.test(slug))).toBe(true)
  })
})

describe('urlPathFromFile', () => {
  it('gives the page URL path of a content file path', () => {
    expect(urlPathFromFile('outillage/default/en/hmr')).toBe('en/tooling/hot-reload')
    expect(urlPathFromFile('outillage/default/en')).toBe('en/tooling')
    expect(urlPathFromFile('outillage/default/fr/hmr.mdx')).toBe('fr/outillage/hmr')
  })
})
