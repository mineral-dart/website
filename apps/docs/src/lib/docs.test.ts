import { describe, expect, it } from 'vitest'
import {
  buildHref,
  buildHrefFromParts,
  buildNavTree,
  buildSwitchHref,
  findPageHref,
  getPagination,
  getProjects,
  loadMetaFiles,
  type MetaFile,
} from './docs'

const entry = (id: string) => ({ id }) as never

describe('getProjects', () => {
  const entries = [
    entry('guides/default/fr/concepts/a'),
    entry('deploiement/default/fr/index'),
    entry('decouvrir/default/fr/index'),
    entry('decouvrir/default/fr/other'),
  ]
  const meta: Record<string, MetaFile> = {
    decouvrir: { title: 'Découvrir', icon: 'compass', order: 1 },
    guides: { title: 'Guides', icon: 'book-open', order: 2 },
    deploiement: { title: 'Déploiement', icon: 'rocket', order: 5 },
  }

  it('sorts projects by the order of their _meta.json', () => {
    expect(getProjects(entries, meta).map((p) => p.name)).toEqual([
      'decouvrir',
      'guides',
      'deploiement',
    ])
  })

  it('exposes title and icon from _meta.json', () => {
    const [first] = getProjects(entries, meta)
    expect(first).toMatchObject({ name: 'decouvrir', title: 'Découvrir', icon: 'compass', order: 1 })
  })

  it('puts projects without order last and keeps them listed once', () => {
    const projects = getProjects([...entries, entry('zeta/default/fr/x')], meta)
    expect(projects.at(-1)?.name).toBe('zeta')
    expect(projects.filter((p) => p.name === 'decouvrir')).toHaveLength(1)
  })
})

describe('buildNavTree', () => {
  const page = (id: string, title: string, order: number) =>
    ({ id, data: { title, order } }) as never

  it('lists the tab root page (index.mdx) in the sidebar', () => {
    const entries = [
      page('decouvrir/default/fr', 'Accueil', 1),
      page('decouvrir/default/fr/suite', 'Suite', 2),
    ]
    const tree = buildNavTree(entries, {}, 'decouvrir', 'default', 'fr')
    expect(tree.map((item) => [item.title, item.href])).toEqual([
      ['Accueil', '/fr/decouvrir/'],
      ['Suite', '/fr/decouvrir/suite/'],
    ])
  })
})

describe('findPageHref', () => {
  const page = (id: string) => ({ id, data: { title: id } }) as never
  const entries = [page('decouvrir/default/fr/demarrage-rapide'), page('decouvrir/default/fr/exemples')]

  it('returns the href of the page with that id', () => {
    expect(findPageHref(entries, 'decouvrir/default/fr/demarrage-rapide')).toBe('/fr/decouvrir/demarrage-rapide/')
  })

  it('returns null when the page does not exist', () => {
    expect(findPageHref(entries, 'decouvrir/default/en/demarrage-rapide')).toBeNull()
  })
})

describe('getProjects titles', () => {
  const entries = [entry('decouvrir/default/fr/a'), entry('decouvrir/default/en/a')]
  const meta: Record<string, MetaFile> = {
    decouvrir: { title: 'Découvrir', titles: { en: 'Discover' }, order: 1 },
  }

  it('uses the localized title for the given locale', () => {
    expect(getProjects(entries, meta, 'en')[0].title).toBe('Discover')
  })

  it('keeps the default title for French and for locales without one', () => {
    expect(getProjects(entries, meta, 'fr')[0].title).toBe('Découvrir')
    expect(getProjects(entries, meta, 'de')[0].title).toBe('Découvrir')
    expect(getProjects(entries, meta)[0].title).toBe('Découvrir')
  })
})

describe('section _meta.json files', () => {
  const metas = loadMetaFiles(import.meta.glob('../content/docs/*/_meta.json', { eager: true }))

  it('give every section an English title', () => {
    expect(Object.fromEntries(Object.entries(metas).map(([k, m]) => [k, m.titles?.en]))).toEqual({
      decouvrir: 'Discover',
      guides: 'Guides',
      discord: 'Discord',
      outillage: 'Tooling',
      deploiement: 'Deployment',
    })
  })
})

describe('English URLs', () => {
  const page = (id: string) => ({ id, data: { title: id } }) as never

  it('translates the section and page segments for English pages', () => {
    expect(buildHref(page('decouvrir/default/en/demarrage-rapide'))).toBe('/en/discover/quickstart/')
    expect(buildHref(page('guides/default/en/commandes/sous-commandes'))).toBe('/en/guides/commands/subcommands/')
    expect(buildHref(page('outillage/default/en/hmr'))).toBe('/en/tooling/hot-reload/')
  })

  it('maps section index pages to the section root', () => {
    expect(buildHref(page('outillage/default/en/index'))).toBe('/en/tooling/')
    expect(buildHref(page('outillage/default/en'))).toBe('/en/tooling/')
    expect(buildHref(page('outillage/default/fr'))).toBe('/fr/outillage/')
  })

  it('keeps French URLs unchanged', () => {
    expect(buildHref(page('outillage/default/fr/hmr'))).toBe('/fr/outillage/hmr/')
    expect(buildHref(page('guides/default/fr/commandes/sous-commandes'))).toBe('/fr/guides/commandes/sous-commandes/')
  })

  it('falls back to the file segment when the table has no entry', () => {
    expect(buildHrefFromParts('outillage', 'default', 'en', ['inconnu'])).toBe('/en/tooling/inconnu/')
  })

  it('keeps a permalink as is', () => {
    expect(buildHref({ id: 'outillage/default/en/hmr', data: { title: 'x', permalink: '/custom' } } as never)).toBe('/custom')
  })

  it('builds the English sidebar and pagination from English hrefs', () => {
    const entries = [
      { id: 'decouvrir/default/en', data: { title: 'Home', order: 1 } },
      { id: 'decouvrir/default/en/demarrage-rapide', data: { title: 'Quickstart', order: 2 } },
    ] as never[]
    const tree = buildNavTree(entries, {}, 'decouvrir', 'default', 'en')
    expect(tree.map((item) => item.href)).toEqual(['/en/discover/', '/en/discover/quickstart/'])
    expect(getPagination('/en/discover/', entries as never).next?.href).toBe('/en/discover/quickstart/')
  })
})

describe('buildSwitchHref between French and English', () => {
  const page = (id: string) => ({ id, data: { title: id } }) as never
  const entries = [
    page('guides/default/fr/commandes/sous-commandes'),
    page('guides/default/fr/commandes/options'),
    page('guides/default/en/commandes/options'),
    page('guides/default/en/commandes/sous-commandes'),
  ]
  const segments = ['commandes', 'sous-commandes']

  it('lands on the English twin from a French page', () => {
    expect(
      buildSwitchHref(entries, { project: 'guides', version: 'default', locale: 'fr', segments }, { locale: 'en' }),
    ).toBe('/en/guides/commands/subcommands/')
  })

  it('lands on the French twin from an English page', () => {
    expect(
      buildSwitchHref(entries, { project: 'guides', version: 'default', locale: 'en', segments }, { locale: 'fr' }),
    ).toBe('/fr/guides/commandes/sous-commandes/')
  })
})
