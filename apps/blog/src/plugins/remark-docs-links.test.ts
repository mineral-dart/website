import { describe, expect, it } from 'vitest'
import { remarkDocsLinks } from './remark-docs-links'

function link(url: string) {
  return { type: 'link', url, children: [] }
}

function run(nodes: any[], docsUrl = 'https://docs.x/') {
  const tree = { type: 'root', children: nodes }
  remarkDocsLinks({ docsUrl })(tree as any)
  return nodes
}

describe('remarkDocsLinks', () => {
  it('rewrites a docs section link and keeps its hash', () => {
    expect(run([link('/fr/outillage/hmr#lancer')])[0].url).toBe('https://docs.x/fr/outillage/hmr#lancer')
  })

  it('rewrites a section root with or without a trailing slash', () => {
    const [a, b] = run([link('/fr/discord/'), link('/fr/guides')])
    expect(a.url).toBe('https://docs.x/fr/discord/')
    expect(b.url).toBe('https://docs.x/fr/guides')
  })

  it('leaves blog links alone', () => {
    expect(run([link('/fr/improve-your-productivity-with-hmr')])[0].url).toBe('/fr/improve-your-productivity-with-hmr')
  })

  it('rewrites a card directive href', () => {
    const card = { type: 'containerDirective', name: 'card', attributes: { href: '/fr/guides/concepts/client' }, children: [] }
    expect(run([card])[0].attributes.href).toBe('https://docs.x/fr/guides/concepts/client')
  })

  it('changes nothing without a docs URL', () => {
    expect(run([link('/fr/outillage/hmr')], '')[0].url).toBe('/fr/outillage/hmr')
  })
})
