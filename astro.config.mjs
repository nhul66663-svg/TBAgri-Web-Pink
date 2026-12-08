// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO: thay bằng tên miền thật khi deploy (dùng cho sitemap, canonical, Open Graph).
const SITE_URL = process.env.SITE_URL || 'https://www.tbagri.example';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'es', locales: { es: 'es-CU', en: 'en' } },
    }),
  ],
});
