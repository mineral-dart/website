import type { Locale } from './use-locale'

// Docs pages linked from the landing, per locale. English URLs come from
// apps/docs/src/lib/url-slugs.ts.
const DOCS_PAGES = {
  home: { en: '/en/discover/', fr: '/fr/decouvrir/' },
  testing: { en: '/en/tooling/testing/', fr: '/fr/outillage/tests/' },
  cache: { en: '/en/tooling/cache/', fr: '/fr/outillage/cache/' },
  serverOrPrivate: { en: '/en/guides/events/server-or-private/', fr: '/fr/guides/events/serveur-ou-prive/' },
  deployment: { en: '/en/deployment/', fr: '/fr/deploiement/' },
} satisfies Record<string, Record<Locale, string>>

export type DocsPage = keyof typeof DOCS_PAGES

/** A docs page in the visitor's locale, from the docs base URL. */
export function docsPageHref(docsUrl: string, locale: Locale, page: DocsPage): string {
  const paths: Record<Locale, string> = DOCS_PAGES[page]
  return `${docsUrl.replace(/\/$/, '')}${paths[locale] ?? paths.en}`
}

/** Docs entry page in the visitor's locale, from the docs base URL. */
export function docsHomeHref(docsUrl: string, locale: Locale): string {
  return docsPageHref(docsUrl, locale, 'home')
}
