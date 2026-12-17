// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// DEMO=1 → GitHub Pages önizlemesi (alt klasör + noindex). Normal build → alrasonlogistic.com
const demo = process.env.DEMO === '1';

export default defineConfig({
  site: demo ? 'https://ihatedevelopers.github.io' : 'https://alrasonlogistic.com',
  base: demo ? '/alrason-logistic' : '/',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'always' },
  integrations: demo
    ? []
    : [
        sitemap({
          i18n: { defaultLocale: 'tr', locales: { tr: 'tr-TR', en: 'en-US', de: 'de-DE' } },
          changefreq: 'monthly',
        }),
      ],
});
