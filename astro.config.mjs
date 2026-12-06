// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const isGitHubPages = process.env.GITHUB_ACTIONS === 'true';

export default defineConfig({
  // URL publique (balises canonical, Open Graph, sitemap). Surchargeable par la variable SITE_URL
  // dans Cloudflare Pages, par exemple tant que le nom de domaine n'est pas branché.
  site: isGitHubPages ? 'https://aneskettaf-beep.github.io' : (process.env.SITE_URL ?? 'https://www.garage-rnp.fr'),
  base: isGitHubPages ? '/garage-rnp' : '/',
  output: 'static',
  trailingSlash: 'always',
  // Précharge les pages internes au survol : navigation quasi instantanée.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/mentions-legales/') && !page.includes('/confidentialite/'),
      // Date de génération du site : indique à Google que les pages ont été mises à jour.
      lastmod: new Date(),
    }),
  ],
});
