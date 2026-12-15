import type { Root } from 'mdast'
import { withTrailingSlash } from '@explainer/ui'

// French and English section slugs (apps/docs/src/lib/url-slugs.ts).
const docsPathPattern = /^\/(en|fr)\/(decouvrir|guides|discord|outillage|deploiement|discover|tooling|deployment)(\/|#|$)/

function visitNodes(node: any, visitor: (n: any) => void) {
  visitor(node)
  if (node.children) {
    for (const child of node.children) {
      visitNodes(child, visitor)
    }
  }
}

/**
 * Remark plugin that rewrites internal docs links to point to the docs app URL.
 * Links into a docs section (`/fr/outillage/...`, `/en/tooling/...`, `/en/guides`...) are prefixed with the docs base URL.
 */
export function remarkDocsLinks(options?: { docsUrl?: string }) {
  const docsUrl = (options?.docsUrl ?? '').replace(/\/$/, '')

  return (tree: Root) => {
    if (!docsUrl) return

    visitNodes(tree, (node: any) => {
      // Rewrite markdown links: [text](/fr/outillage/hmr)
      if (node.type === 'link' && typeof node.url === 'string' && docsPathPattern.test(node.url)) {
        node.url = docsUrl + withTrailingSlash(node.url)
      }

      // Rewrite directive href attributes: :::card{href="/fr/guides/..."}
      if (
        (node.type === 'containerDirective' || node.type === 'leafDirective') &&
        node.attributes?.href &&
        docsPathPattern.test(node.attributes.href)
      ) {
        node.attributes.href = docsUrl + withTrailingSlash(node.attributes.href)
      }
    })
  }
}
