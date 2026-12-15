import react from '@astrojs/react'
import { thumbnailIntegration } from '@explainer/thumbnail/integration'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

export default defineConfig({
  site: process.env.PUBLIC_WEBSITE_URL || undefined,
  integrations: [
    react(),
    thumbnailIntegration({
      appName: 'Mineral',
      content: {
        type: 'static',
        pages: [
          {
            path: '/',
            title: 'Mineral',
            description: 'The Dart framework for Discord bots.',
          },
          {
            path: '/thumbnails/fr',
            title: 'Mineral',
            description: 'Le framework Dart pour les bots Discord.',
          },
        ],
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    envDir: '../../',
    // Same fix as apps/docs and apps/blog: pre-bundle the deps the islands pull
    // from linked workspace packages, so the first dev load does not re-optimize
    // them, reload the page and leave islands unhydrated.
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
      ],
    },
  },
})
