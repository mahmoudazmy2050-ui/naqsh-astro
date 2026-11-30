import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://mahmoudazmy2050-ui.github.io',
  base: '/naqsh-astro',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'auto', format: 'directory' },
  compressHTML: true
});
