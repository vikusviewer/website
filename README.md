# vikusviewer.org

The website of [VIKUS Viewer](https://vikusviewer.org).

The design is based on the original VIKUS Viewer microsite from 2018. It is plain HTML and CSS with no build step, no JavaScript and no external requests. GitHub Pages serves the repository root as it is.

## Edit

- `index.html`: the page
- `assets/style.css`: all styles
- `assets/collections/`: screenshots of the showcased collections (WebP)
- `assets/fonts/`: Lato, self-hosted (SIL Open Font License, see `OFL.txt`)
- `CNAME`: the custom domain for GitHub Pages

To add a collection, copy one of the `<section class="collection">` blocks in `index.html` and set its colours in the `style` attribute.

## Preview locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000.
