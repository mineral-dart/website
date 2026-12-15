import { describe, expect, it } from 'vitest'
import { withTrailingSlash } from './url'

describe('withTrailingSlash', () => {
  it('adds a slash to a page path', () => {
    expect(withTrailingSlash('/en/guides/concepts/client')).toBe('/en/guides/concepts/client/')
  })

  it('keeps the hash and the query after the slash', () => {
    expect(withTrailingSlash('/en/tooling/hot-reload#run')).toBe('/en/tooling/hot-reload/#run')
    expect(withTrailingSlash('/?tags=cache')).toBe('/?tags=cache')
    expect(withTrailingSlash('/fr/discord?x=1')).toBe('/fr/discord/?x=1')
  })

  it('leaves paths that already end with a slash, files and other links alone', () => {
    expect(withTrailingSlash('/en/tooling/')).toBe('/en/tooling/')
    expect(withTrailingSlash('/fr/rss.xml')).toBe('/fr/rss.xml')
    expect(withTrailingSlash('#anchor')).toBe('#anchor')
    expect(withTrailingSlash('https://pub.dev/packages/hmr')).toBe('https://pub.dev/packages/hmr')
    expect(withTrailingSlash('mailto:a@b.c')).toBe('mailto:a@b.c')
  })

  it('adds the slash to absolute URLs on a given origin', () => {
    expect(withTrailingSlash('https://docs.mineral-dart.dev/en/guides', 'https://docs.mineral-dart.dev')).toBe('https://docs.mineral-dart.dev/en/guides/')
  })
})
