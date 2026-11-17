// Every internal link and public file goes through this helper, so the site works
// both at the root of a domain and under a base path (see astro.config.mjs).
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}
