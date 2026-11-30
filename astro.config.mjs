import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import linkChecker from 'astro-better-link-checker';
import * as pagefind from 'pagefind';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const searchIndex = {
  name: 'pagefind-index',
  hooks: {
    'astro:build:generated': async ({ dir, logger }) => {
      try {
        const { index, errors } = await pagefind.createIndex();
        if (errors.length || !index) throw new Error(`Pagefind initialization failed: ${errors.join(', ')}`);
        const result = await index.addDirectory({ path: fileURLToPath(dir) });
        if (result.errors.length) throw new Error(`Pagefind indexing failed: ${result.errors.join(', ')}`);
        const output = await index.writeFiles({ outputPath: join(fileURLToPath(dir), 'pagefind') });
        if (output.errors.length) throw new Error(`Pagefind output failed: ${output.errors.join(', ')}`);
        logger.info(`Processed ${result.page_count} HTML pages for the search index`);
      } finally {
        await pagefind.close();
      }
    },
  },
};

export default defineConfig({
  site: 'https://hermens.com.au',
  integrations: [sitemap(), searchIndex, linkChecker()],
  markdown: {
    shikiConfig: {
      // Matches the dark code block aesthetic
      theme: 'one-dark-pro',
      wrap: false,
    },
  },
});
