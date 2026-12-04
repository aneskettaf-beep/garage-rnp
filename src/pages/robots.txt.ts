import type { APIRoute } from 'astro';
import { sitePath } from '../utils/site-path';

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error('Astro site URL must be configured to generate robots.txt.');

  const sitemap = new URL(sitePath('/sitemap-index.xml'), site).href;
  return new Response(`User-agent: *\nAllow: /\nSitemap: ${sitemap}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
