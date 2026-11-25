// The titles of every page and section of the manual, for the "find" box of the side bar.
import type { APIRoute } from 'astro';
import manual from '../../data/manual.json';

export const GET: APIRoute = () => {
  const pages = manual.pages.map((page) => [page.slug, page.title]);
  const sections = manual.pages.flatMap((page, index) => [
    [page.title, index, '', 1],
    ...page.sections.map((section) => [section.title, index, section.anchor, section.level]),
  ]);
  return new Response(JSON.stringify({ pages, sections }), { headers: { 'Content-Type': 'application/json' } });
};
