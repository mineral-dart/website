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
import { urlPathFromFile } from './src/lib/url-slugs'

export default defineConfig({
  site: process.env.PUBLIC_DOCS_URL || undefined,
  devToolbar: { enabled: false },
  // Fetch a page as soon as its link is hovered or focused, so the client-side
  // navigation does not wait for the download after the click.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [
    react(),
    mdx({
      remarkPlugins: [remarkAutoImport, remarkCodeBlocks, remarkDirective, remarkDirectiveHandler],
    }),
    thumbnailIntegration({
      appName: 'Docs',
      content: { type: 'collection', dir: './src/content/docs', urlPath: urlPathFromFile },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    envDir: '../../',
    // The islands import linked workspace packages as source, which Vite's dep
    // scanner doesn't crawl. Without this list, their deps are discovered on the
    // first page load and re-bundled: modules already requested with the old
    // hash get a 504, islands fail to hydrate ("Invalid hook call", stale header
    // tabs and sidebar after navigation). Deps not declared by apps/docs use
    // the "package > dep" form so Vite resolves them from the package.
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
        '@explainer/auth > oidc-client-ts',
      ],
    },
    // Astro serves on 4321 but Vite's HMR client defaults to its own 5173; pin it
    // so the websocket connects to the real dev port instead of looping on retries.
    server: {
      hmr: { clientPort: 4321 },
    },
  },
  markdown: {
    shikiConfig,
  },
})
