import { readFileSync } from 'node:fs'
import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import mdx from '@astrojs/mdx'
import tailwindcss from '@tailwindcss/vite'
import remarkDirective from 'remark-directive'
import { shikiConfig } from '@explainer/mdx/shiki'
import { remarkAutoImport } from '@explainer/mdx/remark-auto-import'
import { remarkDirectiveHandler } from '@explainer/mdx/remark-directive-handler'
import { remarkCodeBlocks } from '@explainer/mdx/remark-code-blocks'
import { thumbnailIntegration } from '@explainer/thumbnail/integration'
import { remarkDocsLinks } from './src/plugins/remark-docs-links'

function loadRootEnv() {
  try {
    const content = readFileSync('../../.env', 'utf-8')
    const env: Record<string, string> = {}
    for (const line of content.split('\n')) {
      const match = line.match(/^\s*([\w.]+)\s*=\s*(.*)?\s*$/)
      if (match) env[match[1]] = match[2]?.replace(/^['"]|['"]$/g, '') ?? ''
    }
    return env
  } catch {
    return {}
  }
}

const env = loadRootEnv()

export default defineConfig({
  site: process.env.PUBLIC_BLOG_URL || env.PUBLIC_BLOG_URL,
  devToolbar: { enabled: false },
  // Fetch a page as soon as its link is hovered or focused, so the client-side
  // navigation does not wait for the download after the click.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [
    react(),
    mdx({
      remarkPlugins: [
        remarkAutoImport,
        remarkCodeBlocks,
        remarkDirective,
        [remarkDocsLinks, { docsUrl: process.env.PUBLIC_DOCS_URL || env.PUBLIC_DOCS_URL }],
        remarkDirectiveHandler,
      ],
    }),
    thumbnailIntegration({
      appName: 'Blog',
      content: { type: 'collection', dir: './src/content/posts' },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    envDir: '../../',
    // Same fix as apps/docs: the islands import linked workspace packages as
    // source, which Vite's dep scanner doesn't crawl. Pre-bundle their deps so
    // a first page load does not re-optimize them, 504 the old chunks and
    // leave the islands unhydrated ("Invalid hook call", stale header).
    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        'react-dom/client',
        'react/jsx-runtime',
        'react/jsx-dev-runtime',
        '@iconify/react',
        '@explainer/ui > clsx',
        '@explainer/ui > tailwind-merge',
        '@explainer/ui > class-variance-authority',
        '@explainer/ui > @radix-ui/react-slot',
        '@explainer/ui > @radix-ui/react-tabs',
        '@explainer/ui > @radix-ui/react-toggle-group',
        '@explainer/ui > @radix-ui/react-dropdown-menu',
        // Mermaid diagrams in the articles load it on the client.
        '@explainer/mdx > mermaid',
      ],
    },
    // Pin the HMR websocket to the blog dev port (Vite defaults to 5173).
    server: {
      hmr: { clientPort: 4322 },
    },
  },
  markdown: {
    shikiConfig,
  },
})
