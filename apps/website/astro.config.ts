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
  },
})
