import { describe, expect, it } from 'vitest'
import { buildLocaleSwitchUrls, getAdjacentPosts, getLocales, getTagsByLocale, postLocaleSwitchUrls, type Post } from './posts'

function post(id: string, date: string, status: 'draft' | 'published' = 'published', tags: string[] = []): Post {
  return { id, body: '', data: { title: id, description: '', date: new Date(date), tags, status } } as unknown as Post
}

describe('getLocales', () => {
  it('ignores a locale whose only posts are drafts', () => {
    expect(getLocales([post('fr/a', '2025-01-01'), post('en/a', '2025-01-01', 'draft')])).toEqual(['fr'])
  })
})

describe('buildLocaleSwitchUrls', () => {
  it('falls back to the listing when the translation is a draft', () => {
    const fr = post('fr/a', '2025-01-01')
    const posts = [fr, post('en/a', '2025-01-01', 'draft')]
    expect(buildLocaleSwitchUrls(posts, fr, ['en', 'fr'])).toEqual({ en: '/', fr: '/fr/a/' })
  })
})

describe('getAdjacentPosts', () => {
  const newest = post('fr/new', '2025-10-07')
  const middle = post('fr/mid', '2025-01-01')
  const oldest = post('fr/old', '2024-01-01')
  const posts = [oldest, newest, middle, post('en/x', '2025-05-01'), post('fr/draft', '2025-06-01', 'draft')]

  it('gives only the older post for the newest one', () => {
    expect(getAdjacentPosts(posts, newest)).toEqual({ prev: undefined, next: middle })
  })

  it('gives only the newer post for the oldest one', () => {
    expect(getAdjacentPosts(posts, oldest)).toEqual({ prev: middle, next: undefined })
  })

  it('skips drafts and other locales', () => {
    expect(getAdjacentPosts(posts, middle)).toEqual({ prev: newest, next: oldest })
  })
})

describe('postLocaleSwitchUrls', () => {
  it('gives every UI locale a target, the listing when the post has no translation', () => {
    const fr = post('fr/a', '2025-01-01')
    expect(postLocaleSwitchUrls([fr], fr)).toEqual({ en: '/', fr: '/fr/a/' })
  })
})

describe('getTagsByLocale', () => {
  it('groups the tags of published posts by locale', () => {
    const posts = [
      post('fr/a', '2025-01-01', 'published', ['hmr', 'outillage']),
      post('en/a', '2025-01-01', 'published', ['hmr', 'tooling']),
      post('en/b', '2025-02-01', 'draft', ['draft-only']),
    ]
    expect(getTagsByLocale(posts)).toEqual({
      en: [{ name: 'hmr', count: 1 }, { name: 'tooling', count: 1 }],
      fr: [{ name: 'hmr', count: 1 }, { name: 'outillage', count: 1 }],
    })
  })
})

describe('buildLocaleSwitchUrls with twins', () => {
  it('lands on the post with the same file name in the other locale', () => {
    const fr = post('fr/data-structure-migration', '2024-01-01')
    const en = post('en/data-structure-migration', '2024-01-01')
    expect(postLocaleSwitchUrls([fr, en], fr)).toEqual({ en: '/en/data-structure-migration/', fr: '/fr/data-structure-migration/' })
    expect(postLocaleSwitchUrls([fr, en], en)).toEqual({ en: '/en/data-structure-migration/', fr: '/fr/data-structure-migration/' })
  })
})
