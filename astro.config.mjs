// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = process.env.PUBLIC_SITE_URL || 'https://la-hair-salon.example';

export default defineConfig({
  site,
  integrations: [sitemap()],
});
