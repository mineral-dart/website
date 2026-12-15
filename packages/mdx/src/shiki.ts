import type { ShikiConfig } from 'astro'
import type { ShikiTransformer } from 'shiki'
import {
  transformerMetaHighlight,
  transformerNotationDiff,
  transformerNotationErrorLevel,
  transformerNotationFocus,
  transformerNotationHighlight,
  transformerNotationWordHighlight,
} from '@shikijs/transformers'

function transformerMetaLabel(): ShikiTransformer {
  return {
    name: 'transformer-meta-label',
    pre(node) {
      const meta = this.options.meta as { __raw?: string } | string | undefined
      const metaString = typeof meta === 'string' ? meta : meta?.__raw

      if (!metaString) return

      const match = metaString.match(/\[(.*?)\]/)
      if (match) {
        const label = match[1]
        if (node.properties) {
          node.properties['data-label'] = label
        }
      }
    },
  }
}

/** Adds the classes of `transformerNotationDiff` to the given 1-based lines. */
export function transformerLineMarks(marks: Map<number, 'add' | 'remove'>): ShikiTransformer {
  return {
    name: 'transformer-line-marks',
    line(node, line) {
      const mark = marks.get(line)
      if (mark) this.addClassToHast(node, ['diff', mark])
    },
    pre(node) {
      if (marks.size > 0) this.addClassToHast(node, 'has-diff')
    },
  }
}

/** `// [!code ++]`, `// [!code --]`, `// [!code focus]`, `// [!code highlight]`, `// [!code error]` and `// [!code word:…]`. */
export function notationTransformers(): ShikiTransformer[] {
  return [
    transformerNotationDiff(),
    transformerNotationHighlight(),
    transformerNotationWordHighlight(),
    transformerNotationFocus(),
    transformerNotationErrorLevel(),
  ]
}

export const shikiConfig: ShikiConfig = {
  themes: {
    light: 'github-light',
    dark: 'catppuccin-frappe',
  },
  defaultColor: false,
  wrap: true,
  transformers: [
    ...notationTransformers(),
    transformerMetaHighlight(),
    transformerMetaLabel(),
  ],
}
