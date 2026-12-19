// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://wiktoria.mahawir.pl',
  trailingSlash: 'always',
  // v7 domyślnie 'jsx' (usuwa spacje między elementami inline) — true = zachowanie HTML-aware
  compressHTML: true,
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/admin') && !page.includes('/404'),
    }),
  ],
});
