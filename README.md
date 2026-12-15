# vikusviewer.org

The website of [VIKUS Viewer](https://vikusviewer.org), in English and German.

The design is based on the original VIKUS Viewer microsite from 2018. The site is built with [Astro](https://astro.build) into plain HTML and CSS with no external requests. The only JavaScript in the browser is `assets/site.js` (arrow buttons of the collections band, "Show all" button of the project list, current section in the navigation) and `assets/theme.js` (light and dark theme).

## Languages

The start page holds the whole site apart from the legal pages and the documentation; the navigation in the top bar jumps to its sections (`/#collections`, `/#partnership`, `/#roadmap`, `/#about`). The former pages `/about`, `/roadmap` and `/partnership` redirect to these sections (see `astro.config.mjs`).

English pages are at the top level (`/terms`), German pages under `/de/` (`/de/terms`). Both use the same file names, so the language switch in the top bar always leads to the same page in the other language. A change to a text belongs in both languages.

## Edit

- `src/layouts/Base.astro`: the frame of every page (head, top bar, language switch, footer)
- `src/i18n/ui.ts`: the texts of the top bar and footer in both languages
- `src/components/Home.astro`: the start page with all its sections (collections, in use, partnership, roadmap, about), with its English and German texts at the top
- `src/data/collections.ts`: the collections in the band on the start page, with their colours
- `src/data/projects.json`: the project list "In use"; `src/data/projects.ts` holds the German wording of the notes
- `src/pages/*.astro`: the English text pages; `src/pages/de/*.astro`: the German ones. Each starts with a `.page-head`; the content is a series of `<section class="block">` bands, every second one with `alt`, each with an `h2.statement` and a `.prose` column or cards
- `public/`: files that are published as they are
  - `assets/style.css`: all styles
  - `assets/motif-*.svg`: the three motifs (time and tags are from the viewer, texture is new)
  - `assets/collections/`: screenshots of the showcased collections (WebP)
  - `assets/fonts/`: Lato, self-hosted (SIL Open Font License, see `OFL.txt`)
  - `sitemap.xml`: add new pages here, in both languages
  - `CNAME`: the custom domain for GitHub Pages
  - `favicon.svg`, `favicon.ico`: the original VIKUS Viewer favicon (also as `assets/icon.png` and `assets/apple-touch-icon.png`); the SVG is black in light mode and white in dark mode

Links to other websites open in a new tab: give them `target="_blank" rel="noopener"`. Links within vikusviewer.org and `mailto:` links stay as they are. Links within the site start with `/` and have no `.html` (`/terms`, `/de/terms`, `/#about`).

## Preview locally

```
npm install
npm run dev
```

Then open http://localhost:4321. `npm run build` writes the finished site to `dist/`.

## Publish

Every push to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`). In the repository settings, Pages must have "GitHub Actions" as its source.

## Links

`.github/workflows/links.yml` checks all links once a week and can be started by hand under Actions.
