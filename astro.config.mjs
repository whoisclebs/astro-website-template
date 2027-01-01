import sitemap from '@astrojs/sitemap'
import { defineConfig } from 'astro/config'

export default defineConfig({
  // The address of the published site. Canonical links and the sitemap need it.
  site: 'https://example.com',
  trailingSlash: 'always',
  integrations: [sitemap()],
})
