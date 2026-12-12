# Molpylot website: instructions for coding agents

This repository is the public website of Molpylot, a static site built with [Astro](https://astro.build).
AI agents create and maintain it. The Molpylot program lives in another repository; this one holds only
what is meant to be public.

## What the site is

A showcase: what Molpylot does, demo videos, tutorials, the paper and how to get the program, and the
documentation: the user manual of the program, with a side bar to move through it. The tutorials are apart
from the documentation: one page each under `tutorials/`, airier than a page of the manual, with a bar to
move between the tutorials and the steps of the tutorial beside its text.
The audience is computational chemists and structural biologists who have never seen Molpylot.

## Rules on content

- Everything is in English.
- **No invented facts.** Every number and every feature comes from the Molpylot repository
  (`docs/reference/features.md`, `CITATION.cff`, `README.md`, the manual) or from the published paper.
  A sentence you cannot trace to one of them does not go on the site.
- **Only what is released.** Nothing frozen, planned or under development: no coarse-grained models,
  ML/MM dynamics, constant-pH dynamics or built-in chat assistant until the program exposes them.
- **Results of the paper** appear only after the preprint is online, and as the paper states them.
- **Never name other molecular modeling or visualization programs**, and never compare Molpylot with them.
  The open-source engines and libraries Molpylot runs (OpenMM, RDKit, OpenFF, PySCF, AutoDock Vina, OpenFE,
  PLUMED, AmberTools ...) and the public databases it reads are named freely.
- The license summary on the Get page follows the `README.md` of the Molpylot repository word for word
  in substance. The `LICENSE` file of the program is the text that counts: do not paraphrase it further.
  Where the license is named in short (the footer), the name is "PolyForm Strict License 1.0.0 with additional
  permissions", as in the paper: the PolyForm name alone leaves out what Molpylot adds to it.
  What the license forbids (distribution, commercial use without an agreement) is in a box of its own on the Get
  page, above the installation: the owner wants it in sight before the download is used.
- Plain style: short sentences, no superlatives, no marketing adjectives the program cannot prove.
- "Molecular modeling" is written without a hyphen, also before a noun ("a molecular modeling suite").
- The Documentation page names no version of the manual and counts neither its chapters nor its tools: a
  sentence that has to change at every release does not go there.
- Undo is not a feature to point out: nearly every program has one. Do not list it among what Molpylot offers.
- One contact address for every question: `contact` in `site.ts`. Do not add another one. Bugs and suggestions
  go to the issue page of the repository of the releases (`issues` in `site.ts`): the section "Bugs and
  suggestions" of the Get page says so, and the footer links to that section.

## The look

The look of the site: the palette of the logo, Sora headings over Inter text, dark sections, cards. On
2026-11-25 the owner compared three versions and chose this one. The other two are kept as branches, for the
record only: `archive/original-look` (the site as it was before) and `archive/paper-and-ink` (a plainer look,
judged too simple). Do not merge them back.

Two things stay exactly as they were, by the owner's decision of 2026-11-25:

- the first screen of the home page (`.hero-home`): the blended gradient on the words the title
  stresses (`.grad-text`), the two soft lights behind the video and its violet
  shadow. The title is set to stand on four lines (3.4rem, the text column a little wider than the video);
- the buttons, on every page: pills, the primary one with the gradient and its shadow.

Below that first screen, and on the other pages, the details differ from most generated sites:

- the three colours of the wordmark are flat and side by side: no gradient text, no glow, no lifted cards;
- the name in the header is written as the wordmark (`.wordmark`), and a short rule in the three colours stands
  above the heading of each section (`--stripe`) in place of an upper-case label;
- no icons in rounded squares; cards, chips and badges have corners of 6 to 10 px;
- the feature areas of the home page are three rows (build the system, run the calculations, read the results),
  one colour of the wordmark each.

Do not change the first screen of the home page or the buttons without a request, and do not bring gradients,
glows, labels above the headings or icon tiles to the rest.

## The voice

Texts are written as a researcher would describe the program to a colleague: what it does, how, and what it is
built on, in plain sentences. It is still a showcase, so a page may say why something is useful, but with a fact
and not with a slogan. No headings such as "From X to Y" or "A that works like B", no "everything you need".

## Where things are

| What | Where |
|---|---|
| Version, links, contact address, headline numbers, engines | `src/data/site.ts` |
| Feature areas (home cards and Features page) | `src/data/features.ts` |
| Videos (demos, home, installation): titles, steps, YouTube ids | `src/data/videos.ts` |
| Gallery of systems | `src/data/gallery.ts`, images in `src/assets/gallery/` |
| The team's photo, small under *Contact* in the footer | `public/team.jpg` (`src/components/Footer.astro`), the file as the owner gave it: never resized, cropped or made clickable |
| Google Search Console ownership check | `public/google773f5d5655a20a99.html`, the file Google gave, served at the site's root: never edit, move or remove it (Google checks it again to keep the site verified) |
| Tutorials list, with times and needs from the manual | `src/data/tutorials.ts` |
| Teaching page: learn-then-delegate stages, reasons | `src/data/teaching.ts` |
| The preprint: link, DOI, authors | `src/data/site.ts` |
| Documentation: the pages of the manual, its contents, its figures | `src/manual/*.html`, `src/data/manual.json`, `public/docs/images/` (written by `scripts/sync_manual.py`, never by hand) |
| Documentation: side bar, search box, page template | `src/layouts/Docs.astro`, `src/pages/docs/` |
| Tutorials: the list, and the page of a tutorial (bar, steps, text) | `src/pages/tutorials/index.astro`, `src/pages/tutorials/[slug].astro` |
| Where a page of the manual is served (`docs/` or `tutorials/`) and how its links are rewritten | `src/lib/manual.ts` |
| Pages | `src/pages/*.astro` |
| Header, footer, video player | `src/components/` |
| Privacy notice: the data controller, what each service receives | `src/pages/privacy.astro` |
| The visit counter's script (GoatCounter's, unchanged) | `public/count.js` |
| All the styling (design tokens at the top) | `src/styles/global.css` |

Text that appears in more than one place lives in `src/data/`: change it there, not in the pages.
In `.astro` files a line break between a word and an inline element (`<a>`, `<code>`, `<strong>`) is dropped:
write `See the <a ...>` on one line, never `See the` at the end of one line and `<a ...>` at the start of the next.
Internal links and public files go through `url()` of `src/lib/url.ts`.

## Videos

All the videos are on YouTube, and a video that is not on YouTube is not on the site. The repository holds only
their covers, `src/assets/posters/<slug>.png`: the same image the video has on YouTube (1280x720; the originals
are in `videos/thumbnails/` of the manuscript repository). A page shows the cover as it is, with nothing laid
over it but the play button, and loads the YouTube player (privacy-enhanced domain) only after a click. Never
commit a video file.

`src/data/videos.ts` has three lists:

- `videos`: the demos of the Demos page, in the order of a project (build the system, run the calculations, read
  the results);
- `heroVideo`: the video of the home page, the membrane system built by a language model over MCP; it is also the
  second entry of `videos`;
- `installVideos`: the installation videos of the Get page, one per platform and one for a server without a
  display.

To add a video: take its id and its duration from YouTube, add the entry to the list it belongs to and copy its
cover as `src/assets/posters/<slug>.png`. Write the title, the summary and the steps in the voice of the site,
not with the title and the description it has on YouTube. To remove one: delete its entry and its cover, and
look for its slug in `features.ts` (`demo`), `index.astro` and `teaching.astro`.

The site has no videos of the tutorials.

## Privacy

The pages set no cookies and ask nothing of other servers, with two exceptions: the visit counter (GoatCounter,
account `molpylot`, `counter` in `site.ts`: no cookies, no personal data kept) and the YouTube player, loaded only
after a click on a video. The footer names them on every page and links to the privacy notice
(`src/pages/privacy.astro`), which says what GitHub Pages, GoatCounter and YouTube receive.

- The counter's script is GoatCounter's `count.js`, served from this site (`public/count.js`): the pages load
  nothing from GoatCounter's servers, only the count goes there. It is https://gc.zgo.at/count.js as copied on
  2026-12-12 (ISC license, `sha384-2UjvVpptg4JlEVgJI2PdscrjOjPcil/4F1ZvIMJ81CShQnEDSlPI+l4PfogvTLYi`). Never edit
  it; to update it, copy that file again (GoatCounter keeps its `/count` endpoint compatible with older copies).
- The data controller named in the notice is the owner (the owner's decision of 2026-12-12).
- The notice states only what the services say about themselves: the GitHub Pages documentation and GitHub's
  privacy statement, GoatCounter's privacy and GDPR pages, Google's privacy policy and YouTube's help on the
  privacy-enhanced mode. Read them again when you change the notice, and change its date.
- Anything else that contacts another server (a font, a script, a map, an embedded page) needs the owner's yes,
  and the footer and the privacy notice change with it.

## At every release of Molpylot

Since 1.0 a release reaches the users in one of two ways (`docs/install/packages-and-updates.md` of the Molpylot
repository), and the site follows them differently:

- **A release of fixes (`X.Y.Z`) changes nothing here.** It is a code update that an installed Molpylot offers
  at start-up. The owner's rule: the site does not announce it, and no page names "the current version". The Get
  page gives the version of the packages, which stays true.
- **A release with new features (`X.Y.0`)** is a code update too: steps 2 to 4, where the tools, the manual or
  the features changed. The version of the packages stays.
- **New packages (`X.0.0`)**: all the steps.

1. `src/data/site.ts`: `version` and `released` from `CITATION.cff`; `packages`, the names and the sizes of
   the files of the release (`gh release view -R Molpylot-Lab/releases --json assets`). Check that the three
   download links, `downloadsUrl`, `installNotes` and `issues` answer.
2. The documentation: from a checkout of the released Molpylot, with its Python environment, run
   `python scripts/sync_manual.py` of this repository. It builds the manual in a temporary folder and rewrites
   `src/manual/`, `src/data/manual.json` and the figures; nothing is written in the Molpylot repository. Do not
   edit the pages of the manual here: correct the sources in `molpylot/manual/src/`.
3. The numbers: `stats` in `site.ts` are `tools` and `toolGroups` of `src/data/manual.json` after the sync;
   the profile sizes of `agentPoints` in `features.ts` are `profile_tools()` of `molpylot.mcp.server`.
4. `src/data/features.ts`: compare with `docs/reference/features.md` and add what the release exposes.
5. When the paper is published in a journal: replace the preprint in `site.ts` and on the Paper page.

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
