# Molpylot website

The public website of [Molpylot](https://github.com/Molpylot-Lab), a static site built with
[Astro](https://astro.build): features, demo videos, tutorials, the paper and how to get the program.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # the static site in dist/
npm run preview    # serves dist/
```

Node.js 22.23.4 or later.

- The content lives in `src/data/` (version, features, videos, gallery, tutorials); the pages in `src/pages/`.
- The demo videos are on YouTube. Until their ids are in `src/data/videos.ts`, the pages play local copies in
  `public/videos/`, which are not in the repository.
- A push to `main` publishes the site on GitHub Pages (`.github/workflows/deploy.yml`).

The site is maintained by AI agents: the rules they follow are in [AGENTS.md](AGENTS.md).

Copyright (c) 2026 Università degli Studi di Milano-Bicocca. The text and the images of the site may not be
reused without permission.
