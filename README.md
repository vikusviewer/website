# vikusviewer.org

The website of [VIKUS Viewer](https://vikusviewer.org).

The design is based on the original VIKUS Viewer microsite from 2018. It is plain HTML and CSS with no build step and no external requests. The only JavaScript is `assets/site.js` (arrow buttons of the collections band, "Show all" button of the project list) and `assets/theme.js` (light and dark theme). GitHub Pages serves the repository root as it is.

## Edit

- `index.html`: the start page
- `about.html`, `roadmap.html`, `partnership.html`, `terms.html`, `imprint.html`, `privacy.html`: text pages. Each starts with a `.page-head`; the content is a series of `<section class="block">` bands, every second one with `alt`, each with an `h2.statement` and a `.prose` column or cards
- `sitemap.xml`: add new pages here
- `assets/style.css`: all styles
- `assets/motif-*.svg`: the three motifs (time and tags are from the viewer, texture is new)
- `assets/collections/`: screenshots of the showcased collections (WebP)
- `assets/fonts/`: Lato, self-hosted (SIL Open Font License, see `OFL.txt`)
- `CNAME`: the custom domain for GitHub Pages
- `favicon.svg`: the same icon as SVG, black in light mode and white in dark mode (browsers that support SVG favicons use it)
- `favicon.ico`: the original VIKUS Viewer favicon (also as `assets/icon.png` and `assets/apple-touch-icon.png`)

Links to other websites open in a new tab: give them `target="_blank" rel="noopener"`. Links within vikusviewer.org and `mailto:` links stay as they are.

To add a collection, copy one of the `<li class="collection">` blocks in `index.html` and set its colours in the `style` attribute.

## Preview locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

Pages link to each other without `.html` (`/about`), which GitHub Pages resolves. In the local preview, add `.html` by hand.

## Links

`.github/workflows/links.yml` checks all links once a week and can be started by hand under Actions.
