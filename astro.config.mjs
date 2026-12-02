// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.mireilleberrard.com',

  // Keep the legacy `page.html` URLs so existing links and search results still work.
  build: { format: 'file' },

  integrations: [sitemap()],

  vite: {
      build: {
          // Never inline posters as data: URIs, however small: browsers block opening them in a new tab.
          assetsInlineLimit: (filePath) => (filePath.includes('/src/assets/pdf/') ? false : undefined),
      },
	},

  adapter: cloudflare(),
});