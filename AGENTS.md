# Molpylot website: instructions for coding agents

This repository is the public website of Molpylot, a static site built with [Astro](https://astro.build).
AI agents create and maintain it. The Molpylot program lives in another repository; this one holds only
what is meant to be public.

## What the site is

A showcase: what Molpylot does, demo videos, tutorials, the paper and how to get the program.
The audience is computational chemists and structural biologists who have never seen Molpylot.

## Rules on content

- Everything is in English.
- **No invented facts.** Every number and every feature comes from the Molpylot repository
  (`docs/reference/features.md`, `CITATION.cff`, `README.md`, the manual) or from the published paper.
  A sentence you cannot trace to one of them does not go on the site.
- **Only what is released.** Nothing frozen, planned or under development: no coarse-grained models,
  ML/MM dynamics, constant-pH dynamics or built-in chat assistant until the program exposes them.
- **Results of the paper** appear only after the preprint is online, and as the paper states them.
- **Never name other molecular-modeling or visualization programs**, and never compare Molpylot with them.
  The open-source engines and libraries Molpylot runs (OpenMM, RDKit, OpenFF, PySCF, AutoDock Vina, OpenFE,
  PLUMED, AmberTools ...) and the public databases it reads are named freely.
- The license summary on the Get page follows the `README.md` of the Molpylot repository word for word
  in substance. The `LICENSE` file of the program is the text that counts: do not paraphrase it further.
- Plain style: short sentences, no superlatives, no marketing adjectives the program cannot prove.
- Undo is not a feature to point out: nearly every program has one. Do not list it among what Molpylot offers.
- One contact address for every question: `contact` in `site.ts`. Do not add another one.

## The look

The site keeps its own look: the palette of the logo (violet, navy, cyan), Sora headings over Inter text, dark
sections and the mark with the name in the header. On 2026-11-25 the owner compared it, side by side, with a
version restyled on the Molpylot Design System (commit 707aef5, reverted) and kept this one. Do not restyle the
site without a request.

## Where things are

| What | Where |
|---|---|
| Version, links, contact address, headline numbers, engines | `src/data/site.ts` |
| Feature areas (home cards and Features page) | `src/data/features.ts` |
| Demo videos: titles, steps, YouTube ids | `src/data/videos.ts` |
| Gallery of systems | `src/data/gallery.ts`, images in `src/assets/gallery/` |
| Tutorials list, with times and needs from the manual | `src/data/tutorials.ts` |
| Teaching page: learn-then-delegate stages, reasons, learning loop, course tracks, formats | `src/data/teaching.ts` |
| Pages | `src/pages/*.astro` |
| Header, footer, video player | `src/components/` |
| All the styling (design tokens at the top) | `src/styles/global.css` |

Text that appears in more than one place lives in `src/data/`: change it there, not in the pages.
In `.astro` files a line break between a word and an inline element (`<a>`, `<code>`, `<strong>`) is dropped:
write `See the <a ...>` on one line, never `See the` at the end of one line and `<a ...>` at the start of the next.
Internal links and public files go through `url()` of `src/lib/url.ts`.

## Videos

The videos are on YouTube; the repository holds only their poster images (`src/assets/posters/<slug>.jpg`).
`videos.ts` has one entry per video: with a `youtube` id the page shows the poster and loads the YouTube
player (privacy-enhanced domain) after a click; with an empty id it plays `public/videos/<file>`, a local
copy that is ignored by git and exists only to preview the site. **Do not publish the site with an empty
`youtube` id**, and never commit a video file.

To add a video: upload it to YouTube, add the entry to `videos.ts`, and save a 1920x1080 frame of it as
`src/assets/posters/<slug>.jpg`.

## At every release of Molpylot

1. `src/data/site.ts`: `version` and `released` from `CITATION.cff`; the numbers of `stats` from the tool
   catalog (`molpylot.mcp.server.tools_by_area()`).
2. `src/data/features.ts`: compare with `docs/reference/features.md` and add what the release exposes.
3. When release 1.0 publishes the packages: set `downloadsUrl` in `site.ts`.
4. When the preprint is online: set `preprintUrl` in `site.ts`.

## Working on the site

```bash
npm install
npm run dev        # http://localhost:4321, reloads on save
npm run build      # the static site in dist/
```

Node.js 22.23.4 or later. Before every push: `npm run build` must finish without errors, and the pages you
changed must be looked at in a browser at desktop and phone width.

## Publishing

A push to `main` builds the site and publishes it on GitHub Pages (`.github/workflows/deploy.yml`).
Small corrections go straight to `main`. A new page, a new section or a change of the design goes on a
branch with a pull request, so that the owner sees it before it is public.
