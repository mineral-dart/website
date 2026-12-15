import type { CollectionEntry } from 'astro:content'
import { ui } from '../i18n/ui'

export type Post = CollectionEntry<'posts'>

const localeBcp47: Record<string, string> = {
  en: 'en-US',
  fr: 'fr-FR',
  de: 'de-DE',
  es: 'es-ES',
  pt: 'pt-BR',
  ja: 'ja-JP',
}

export function getPublishedPosts(posts: Post[]): Post[] {
  return posts
    .filter((post) => post.data.status === 'published')
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
}

export function getAllTags(posts: Post[]): { name: string; count: number }[] {
  const tagMap = new Map<string, number>()
  for (const post of posts) {
    if (post.data.status !== 'published') continue
    for (const tag of post.data.tags) {
      tagMap.set(tag, (tagMap.get(tag) ?? 0) + 1)
    }
  }
  return Array.from(tagMap.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
}

/** Tags of the published posts, grouped by post locale, so the listing filter offers only the visitor's tags. */
export function getTagsByLocale(posts: Post[]): Record<string, { name: string; count: number }[]> {
  const byLocale: Record<string, { name: string; count: number }[]> = {}
  for (const locale of getLocales(posts)) {
    byLocale[locale] = getAllTags(getPostsByLocale(posts, locale))
  }
  return byLocale
}

export function getPostLocale(post: Post): string {
  return post.id.split('/')[0]
}

export function getPostSlug(post: Post): string {
  // id is "en/my-post.mdx" or "en/my-post" — strip locale prefix and extension
  const withoutLocale = post.id.includes('/') ? post.id.split('/').slice(1).join('/') : post.id
  return withoutLocale.replace(/\.mdx$/, '')
}

export function getPostHref(post: Post): string {
  // Trailing slash: the host serves slug/index.html and redirects /slug to /slug/.
  return `/${getPostLocale(post)}/${getPostSlug(post)}/`
}

export function getPostsByLocale(posts: Post[], locale: string): Post[] {
  return posts.filter((post) => getPostLocale(post) === locale)
}

export function getLocales(posts: Post[]): string[] {
  const locales = new Set<string>()
  for (const post of getPublishedPosts(posts)) {
    locales.add(getPostLocale(post))
  }
  return Array.from(locales).sort()
}

export function buildLocaleSwitchUrls(posts: Post[], currentPost: Post, locales: string[]): Record<string, string> {
  const slug = getPostSlug(currentPost)
  const urls: Record<string, string> = {}
  for (const locale of locales) {
    const match = getPublishedPosts(posts).find((p) => getPostLocale(p) === locale && getPostSlug(p) === slug)
    if (match) {
      urls[locale] = getPostHref(match)
    } else {
      urls[locale] = '/'
    }
  }
  return urls
}

/** Locale switch targets for a post page: every UI locale, so the header toggle always navigates. */
export function postLocaleSwitchUrls(posts: Post[], currentPost: Post): Record<string, string> {
  return buildLocaleSwitchUrls(posts, currentPost, Object.keys(ui))
}

/** Neighbours in the same locale, newest first: `prev` is newer, `next` is older. */
export function getAdjacentPosts(posts: Post[], current: Post): { prev?: Post; next?: Post } {
  const locale = getPostLocale(current)
  const list = getPublishedPosts(posts).filter((p) => getPostLocale(p) === locale)
  const index = list.findIndex((p) => p.id === current.id)
  if (index === -1) return { prev: undefined, next: undefined }
  return { prev: list[index - 1], next: list[index + 1] }
}

export function formatDate(date: Date, locale = 'en'): string {
  const bcp47 = localeBcp47[locale] ?? `${locale}-${locale.toUpperCase()}`
  return date.toLocaleDateString(bcp47, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function getReadingTime(body: string): number {
  const text = body.replace(/<[^>]*>/g, '').replace(/\{[^}]*\}/g, '')
  const words = text.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(words / 200))
}
