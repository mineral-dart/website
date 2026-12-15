import type { Locale } from './use-locale'

// First docs section per locale: /fr/decouvrir/ and its English URL from
// apps/docs/src/lib/url-slugs.ts.
const DOCS_HOME: Record<Locale, string> = {
  en: '/en/discover/',
  fr: '/fr/decouvrir/',
}

/** Docs entry page in the visitor's locale, from the docs base URL. */
export function docsHomeHref(docsUrl: string, locale: Locale): string {
  return `${docsUrl.replace(/\/$/, '')}${DOCS_HOME[locale] ?? DOCS_HOME.en}`
}
