// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// User site repo (<username>.github.io), so no `base` is needed.
export default defineConfig({
  site: 'https://ishmam367.github.io',
  output: 'static',
  integrations: [sitemap()],
});
