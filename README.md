# vikusviewer.org

The website of [VIKUS Viewer](https://vikusviewer.org).

The design is based on the original VIKUS Viewer microsite from 2018. It is plain HTML and CSS with no build step and no external requests. The only JavaScript is `assets/site.js`, a small script for the arrow buttons of the collections band and the "Show all" button of the project list. GitHub Pages serves the repository root as it is.

## Edit

- `index.html`: the page
- `imprint.html`, `privacy.html`: legal pages
- `assets/style.css`: all styles
- `assets/motif-*.svg`: the three motifs (time and tags are from the viewer, texture is new)
- `assets/collections/`: screenshots of the showcased collections (WebP)
- `assets/fonts/`: Lato, self-hosted (SIL Open Font License, see `OFL.txt`)
- `CNAME`: the custom domain for GitHub Pages

To add a collection, copy one of the `<li class="collection">` blocks in `index.html` and set its colours in the `style` attribute.

## Preview locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000.
