import { defineConfig } from 'astro/config';

// `site` is the public address. Change it here when the site gets its own domain.
// For a project site (https://<org>.github.io/<repo>/) also set `base: '/<repo>'`:
// every internal link goes through `src/lib/url.ts`, so nothing else changes.
export default defineConfig({
  site: 'https://molpylot-lab.github.io',
  vite: {
    server: {
      // The sources may sit on a Windows drive seen from WSL, where file events do not arrive.
      watch: { usePolling: true, interval: 500 },
    },
  },
});
