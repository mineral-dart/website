import { describe, expect, it } from 'vitest'
import { buildNavTree, findPageHref, getProjects, type MetaFile } from './docs'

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
      ['Suite', '/fr/decouvrir/suite'],
    ])
  })
})

describe('findPageHref', () => {
  const page = (id: string) => ({ id, data: { title: id } }) as never
  const entries = [page('decouvrir/default/fr/demarrage-rapide'), page('decouvrir/default/fr/exemples')]

  it('returns the href of the page with that id', () => {
    expect(findPageHref(entries, 'decouvrir/default/fr/demarrage-rapide')).toBe('/fr/decouvrir/demarrage-rapide')
  })

  it('returns null when the page does not exist', () => {
    expect(findPageHref(entries, 'decouvrir/default/en/demarrage-rapide')).toBeNull()
  })
})
