/**
 * English URL segments, keyed by the French file path under `content/docs`
 * without version and locale (`guides/commandes/sous-commandes`). The value
 * replaces the last segment of that path; a section is a key without `/`.
 */
export const EN_URL_SLUGS: Readonly<Record<string, string>> = {
  decouvrir: 'discover',
  guides: 'guides',
  discord: 'discord',
  outillage: 'tooling',
  deploiement: 'deployment',
  'decouvrir/demarrage-rapide': 'quickstart',
  'decouvrir/exemples': 'examples',
  'decouvrir/fonctionnement': 'how-it-works',
  'decouvrir/pourquoi-mineral': 'why-mineral',
  'deploiement/docker-swarm': 'docker-swarm',
  'deploiement/image-docker': 'docker-image',
  'deploiement/interactions-http': 'http-interactions',
  'deploiement/kubernetes': 'kubernetes',
  'deploiement/plusieurs-processus': 'several-processes',
  'deploiement/production': 'production',
  'discord/guildes': 'guilds',
  'discord/membres': 'members',
  'discord/messages': 'messages',
  'discord/moderation': 'moderation',
  'discord/monetisation': 'monetization',
  'discord/roles': 'roles',
  'discord/salons': 'channels',
  'discord/sondages': 'polls',
  'discord/threads': 'threads',
  'discord/voix': 'voice',
  'guides/commandes': 'commands',
  'guides/composants': 'components',
  'guides/concepts': 'concepts',
  'guides/events': 'events',
  'guides/commandes/autocomplete': 'autocomplete',
  'guides/commandes/conditions': 'guards',
  'guides/commandes/definitions-fichier': 'file-definitions',
  'guides/commandes/erreurs': 'errors',
  'guides/commandes/menus-contextuels': 'context-menus',
  'guides/commandes/options': 'options',
  'guides/commandes/slash-commands': 'slash-commands',
  'guides/commandes/sous-commandes': 'subcommands',
  'guides/commandes/traductions': 'translations',
  'guides/composants/boutons': 'buttons',
  'guides/composants/interactifs': 'interactive',
  'guides/composants/menus-selection': 'select-menus',
  'guides/composants/modals': 'modals',
  'guides/composants/routage': 'routing',
  'guides/concepts/client': 'client',
  'guides/concepts/container': 'container',
  'guides/concepts/global-states': 'global-states',
  'guides/concepts/providers': 'providers',
  'guides/concepts/reglages-serveur': 'server-settings',
  'guides/concepts/taches-planifiees': 'scheduled-tasks',
  'guides/events/ecouter': 'listening',
  'guides/events/liste': 'list',
  'guides/events/serveur-ou-prive': 'server-or-private',
  'outillage/cache': 'cache',
  'outillage/cli': 'cli',
  'outillage/environnement': 'environment',
  'outillage/hmr': 'hot-reload',
  'outillage/logger': 'logger',
  'outillage/placeholders': 'placeholders',
  'outillage/tests': 'testing',
}

const URL_SLUGS: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  en: EN_URL_SLUGS,
}

/**
 * URL segments for a file path (`[section, ...folders, page]`) in `locale`.
 * Locales without a table, and paths missing from it, keep the file segments.
 */
export function localizeSegments(locale: string, path: string[]): string[] {
  const table = URL_SLUGS[locale]
  if (!table) return [...path]
  return path.map((segment, i) => table[path.slice(0, i + 1).join('/')] ?? segment)
}

/** URL of a docs page from its file parts; an `index` page maps to its folder root. */
export function localizedHref(project: string, version: string, locale: string, segments: string[]): string {
  const pageSegments = segments.at(-1) === 'index' ? segments.slice(0, -1) : segments
  const [section, ...rest] = localizeSegments(locale, [project, ...pageSegments])
  const versionSegment = version === 'default' ? '' : `/${version}`
  // Trailing slash: the host serves page/index.html and redirects /page to /page/.
  return `/${locale}/${section}${versionSegment}/${rest.map((segment) => `${segment}/`).join('')}`
}

/** URL path (no leading slash) of a content file path like `outillage/default/en/hmr`. */
export function urlPathFromFile(filePath: string): string {
  const [project, version, locale, ...segments] = filePath.replace(/\.mdx?$/, '').split('/')
  return localizedHref(project, version, locale, segments).replace(/^\//, '').replace(/\/$/, '')
}
