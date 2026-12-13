import { defineConfig } from 'astro/config';

// For a custom domain later: set site to it and remove base.
export default defineConfig({
  site: 'https://sj020.github.io',
  base: '/portfolio',
  trailingSlash: 'always',
});
