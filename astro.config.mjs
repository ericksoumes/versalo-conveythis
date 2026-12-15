import { defineConfig } from 'astro/config';

// The canonical link and og:image need an absolute URL. Vercel provides the
// production domain at build time; set SITE_URL to override it.
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site =
  process.env.SITE_URL ||
  (vercelDomain ? `https://${vercelDomain}` : 'http://localhost:4321');

export default defineConfig({
  site,
  build: { inlineStylesheets: 'always' },
});
