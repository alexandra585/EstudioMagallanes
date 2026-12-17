import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'

// IMPORTANTE: cuando compren el dominio propio (ej. https://www.magallanesmontero.pe),
// cambien esta URL. Se usa para la URL canónica, el sitemap y las etiquetas de redes sociales.
export const SITE_URL = 'https://estudio-magallanes.vercel.app'

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [react(), sitemap({ filter: page => !page.includes('/gracias') })],
})
