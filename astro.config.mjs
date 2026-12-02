// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages:
// - repo "USERNAME.github.io"  -> SITE=https://USERNAME.github.io, BASE_PATH=/
// - repo "nazwa-repo"          -> SITE=https://USERNAME.github.io, BASE_PATH=/nazwa-repo
// Workflow w .github/workflows/deploy.yml ustawia te wartości automatycznie.
export default defineConfig({
  site: process.env.SITE ?? 'https://USERNAME.github.io',
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'ignore',
  markdown: {
    shikiConfig: { theme: 'github-dark' },
  },
});
