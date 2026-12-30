# Grayde docs

Source of [docs.grayde.net](https://docs.grayde.net), the documentation for Grayde for Jira. Built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build), published with GitHub Pages.

This repository is public. Keep app source code, customer names and internal information out of it.

## Edit a page

Pages are Markdown files in `src/content/docs/`. A push to `main` builds and publishes the site.

```bash
nvm use
npm install
npm run dev      # preview on http://localhost:4321
npm run build    # full build, fails on broken links
```

Link to other pages with relative links (`../grayde-score/`), so the site also works on its github.io address. New pages go into the sidebar in `astro.config.mjs`.

## Writing style

- American English, short sentences, sentence case for headings.
- Use the terms from the app: Grayde score, quality standard, work item, space, assess.
- Styling lives in `src/styles/grayde.css`.

© Brainboss. All rights reserved.
