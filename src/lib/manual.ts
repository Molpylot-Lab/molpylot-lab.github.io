// The pages of the manual (src/manual/*.html, written by scripts/sync_manual.py) link to each other as
// `../<page>/` and to their figures as `../images/<name>.webp`. On the site the chapters and the reference are
// under docs/ and the tutorials under tutorials/: these functions say where a page is and rewrite the links
// of a body.
import { url } from './url';

// "t03-replicas-and-analysis" is a tutorial, served as tutorials/03-replicas-and-analysis/.
export const isTutorial = (slug: string): boolean => /^t\d\d-/.test(slug);
export const tutorialSlug = (slug: string): string => slug.slice(1);
export const tutorialNumber = (slug: string): number => Number(slug.slice(1, 3));

export const pagePath = (slug: string): string =>
  isTutorial(slug) ? `tutorials/${tutorialSlug(slug)}/` : `docs/${slug}/`;

export function resolveLinks(body: string): string {
  return body
    .replace(/(href|src)="\.\.\/images\//g, (_match, attribute: string) => `${attribute}="${url('docs/images/')}`)
    .replace(/href="\.\.\/([A-Za-z0-9_-]+)\//g, (_match, name: string) => `href="${url(pagePath(name))}`)
    .replace(/href="\.\.\/(#[^"]*)?"/g, (_match, anchor = '') => `href="${url('docs/')}${anchor}"`);
}

// The body of a tutorial without its title: the page draws its own.
export const withoutTitle = (body: string): string => body.replace(/^<h1[^>]*>[\s\S]*?<\/h1>\s*/, '');
