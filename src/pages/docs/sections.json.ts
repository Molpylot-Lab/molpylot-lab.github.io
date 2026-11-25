// The titles of every page and section of the manual and of the tutorials, for the "find" box of the side bar.
import type { APIRoute } from 'astro';
import manual from '../../data/manual.json';
import { pagePath } from '../../lib/manual';

export const GET: APIRoute = () => {
  const pages = manual.pages.map((page) => [pagePath(page.slug), page.title]);
  const sections = manual.pages.flatMap((page, index) => [
    [page.title, index, '', 1],
    ...page.sections.map((section) => [section.title, index, section.anchor, section.level]),
  ]);
  return new Response(JSON.stringify({ pages, sections }), { headers: { 'Content-Type': 'application/json' } });
};
