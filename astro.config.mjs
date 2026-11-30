import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import linkChecker from 'astro-better-link-checker';

export default defineConfig({
  site: 'https://hermens.com.au',
  integrations: [sitemap(), linkChecker()],
  markdown: {
    shikiConfig: {
      // Matches the dark code block aesthetic
      theme: 'one-dark-pro',
      wrap: false,
    },
  },
});
