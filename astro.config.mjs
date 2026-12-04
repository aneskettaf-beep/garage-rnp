// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const isGitHubPages = process.env.GITHUB_ACTIONS === 'true';

export default defineConfig({
  site: isGitHubPages ? 'https://aneskettaf-beep.github.io' : 'https://www.garage-rnp.fr',
  base: isGitHubPages ? '/garage-rnp' : '/',
  output: 'static',
  trailingSlash: 'always',
  // Précharge les pages internes au survol : navigation quasi instantanée.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/mentions-legales/') && !page.includes('/confidentialite/'),
    }),
  ],
});
