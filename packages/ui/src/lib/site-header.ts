import { LINKS } from './links'

export type SiteApp = 'website' | 'docs' | 'blog'

export interface SiteHeaderLabels {
  docs: string
  guide: string
  blog: string
  changelog: string
  github: string
  getStarted: string
  language: string
  navigation: string
  theme: { label: string; light: string; dark: string; system: string }
}

export interface SiteHeaderLinks {
  home: string
  docs: string
  guide: string
  blog: string
  changelog: string
  github: string
  quickstart: string
}

const LABELS: Record<'en' | 'fr', SiteHeaderLabels> = {
  en: {
    docs: 'Docs',
    guide: 'Guide',
    blog: 'Blog',
    changelog: 'Changelog',
    github: 'GitHub',
    getStarted: 'Get started',
    language: 'Language',
    navigation: 'Main navigation',
    theme: { label: 'Theme', light: 'Light', dark: 'Dark', system: 'System' },
  },
  fr: {
    docs: 'Docs',
    guide: 'Guide',
    blog: 'Blog',
    changelog: 'Changelog',
    github: 'GitHub',
    getStarted: 'Démarrer',
    language: 'Langue',
    navigation: 'Navigation principale',
    theme: { label: 'Thème', light: 'Clair', dark: 'Sombre', system: 'Système' },
  },
}

/** Labels of the shared top bar; English for any locale other than fr. */
export function siteHeaderLabels(locale: string): SiteHeaderLabels {
  return LABELS[locale as 'en' | 'fr'] ?? LABELS.en
}

const QUICKSTART_PATHS: Record<'en' | 'fr', string> = {
  en: '/en/discover/quickstart/',
  fr: '/fr/decouvrir/demarrage-rapide/',
}

const GUIDES_PATHS: Record<'en' | 'fr', string> = {
  en: '/en/guides/',
  fr: '/fr/guides/',
}

/**
 * Targets of the shared top bar, from the per-app base URLs (PUBLIC_*_URL).
 * The guide and quickstart links follow `locale`; English for any locale other than fr.
 */
export function siteHeaderLinks(urls: Partial<Record<SiteApp, string>> = {}, locale = 'en'): SiteHeaderLinks {
  const docs = urls.docs ?? '/'
  const docsBase = docs.replace(/\/$/, '')
  return {
    home: urls.website ?? '/',
    docs,
    guide: `${docsBase}${GUIDES_PATHS[locale as 'en' | 'fr'] ?? GUIDES_PATHS.en}`,
    blog: urls.blog ?? '/',
    changelog: LINKS.changelog,
    github: LINKS.github,
    quickstart: `${docsBase}${QUICKSTART_PATHS[locale as 'en' | 'fr'] ?? QUICKSTART_PATHS.en}`,
  }
}

export interface SiteFooterLabels {
  copyright: string
  tagline: string
}

/** Text of the shared footer line; English for any locale other than fr. */
export function siteFooterLabels(locale: string): SiteFooterLabels {
  return locale === 'fr'
    ? { copyright: '© 2026 Mineral · MIT', tagline: 'Taillé en Dart' }
    : { copyright: '© 2026 Mineral · MIT', tagline: 'Cut in Dart' }
}
