// The collections in the band on the start page. To add one, copy an entry.
// `style` sets the colours of the card; leave it out for the default.
// Texts with links are HTML: links to other websites need target="_blank" rel="noopener".

const ext = 'target="_blank" rel="noopener"';

export const collections = [
  {
    url: "https://vikusviewer.fh-potsdam.de/fw4/",
    image: "fw4.webp", width: 1600, height: 1000,
    en: {
      circle: "Past<br>Visions",
      open: "Open Past Visions in VIKUS Viewer",
      alt: "Screenshot of Past Visions: drawings stacked in columns by year above a timeline",
      info: `6905 drawings by Frederick William IV of Prussia (1795–1861) made available in collaboration with the <a href="https://www.spsg.de/" ${ext}>Prussian Palaces and Gardens Foundation</a>.`,
    },
    de: {
      circle: "Past<br>Visions",
      open: "Past Visions im VIKUS Viewer öffnen",
      alt: "Screenshot von Past Visions: Zeichnungen, nach Jahren in Spalten über einer Zeitleiste gestapelt",
      info: `6905 Zeichnungen von Friedrich Wilhelm IV. von Preußen (1795–1861), zugänglich gemacht in Zusammenarbeit mit der <a href="https://www.spsg.de/" ${ext}>Stiftung Preußische Schlösser und Gärten</a>.`,
    },
  },
  {
    url: "https://cpietsch.github.io/kunsthaus-viewer/",
    image: "buehrle.webp", width: 1600, height: 1067,
    style: "--bg:#fff; --circle:#0000ff; --circle-text:#fff; --caption:#000;",
    en: {
      circle: "Bührle<br>Collection",
      open: "Open the Bührle Collection in VIKUS Viewer",
      alt: "Screenshot of the Bührle Collection: artworks stacked in columns by year of acquisition from 1949 to 1955",
      info: `633 works acquired by arms manufacturer Emil Bührle (1890–1956), shown with their provenance, made in collaboration with <a href="https://www.kunsthaus.ch/" ${ext}>Kunsthaus Zürich</a>.`,
    },
    de: {
      circle: "Sammlung<br>Bührle",
      open: "Sammlung Bührle im VIKUS Viewer öffnen",
      alt: "Screenshot der Sammlung Bührle: Kunstwerke, nach Erwerbsjahr von 1949 bis 1955 in Spalten gestapelt",
      info: `633 Werke, die der Waffenfabrikant Emil Bührle (1890–1956) erwarb, gezeigt mit ihrer Provenienz, entstanden in Zusammenarbeit mit dem <a href="https://www.kunsthaus.ch/" ${ext}>Kunsthaus Zürich</a>.`,
    },
  },
  {
    url: "https://vikusviewer.fh-potsdam.de/goethe/",
    image: "goethe.webp", width: 1426, height: 951,
    style: "--bg:#9f6416; --circle:#f8e0bd; --circle-text:#422c0e; --caption:#000;",
    en: {
      circle: "Goethe’s Library",
      open: "Open Goethe’s Library in VIKUS Viewer",
      alt: "Screenshot of Goethe’s Library: book covers arranged by year with timeline notes",
      info: `3273 books contained in the library of Johann Wolfgang von Goethe (1749–1832) made available in collaboration with <a href="https://www.mww-forschung.de" ${ext}>Forschungsverbund Marbach Weimar Wolfenbüttel</a>.`,
    },
    de: {
      circle: "Goethes Bibliothek",
      open: "Goethes Bibliothek im VIKUS Viewer öffnen",
      alt: "Screenshot von Goethes Bibliothek: Bucheinbände, nach Jahren geordnet, mit Anmerkungen an der Zeitleiste",
      info: `3273 Bücher aus der Bibliothek von Johann Wolfgang von Goethe (1749–1832), zugänglich gemacht in Zusammenarbeit mit dem <a href="https://www.mww-forschung.de" ${ext}>Forschungsverbund Marbach Weimar Wolfenbüttel</a>.`,
    },
  },
  {
    url: "https://vikusviewer.fh-potsdam.de/recs/",
    image: "recs.webp", width: 1500, height: 1000,
    style: "--bg:#999989; --circle:#eeefe1; --caption:#000;",
    en: {
      circle: "Pamphlet leaflets",
      open: "Open Pamphlet leaflets in VIKUS Viewer",
      alt: "Screenshot of the pamphlet collection: title pages grouped by year",
      info: `212 multi-page pamphlets from the time of the Seven Years’ War (1756–1763) made available in collaboration with the <a href="https://recs.hypotheses.org" ${ext}>Research Center Sanssouci</a>.`,
    },
    de: {
      circle: "Flug&shy;schriften",
      open: "Flugschriften im VIKUS Viewer öffnen",
      alt: "Screenshot der Flugschriftensammlung: Titelseiten, nach Jahren gruppiert",
      info: `212 mehrseitige Flugschriften aus der Zeit des Siebenjährigen Krieges (1756–1763), zugänglich gemacht in Zusammenarbeit mit dem <a href="https://recs.hypotheses.org" ${ext}>Research Center Sanssouci</a>.`,
    },
  },
  {
    url: "https://vikusviewer.fh-potsdam.de/muenzen/",
    image: "muenzen.webp", width: 1500, height: 1000,
    style: "--bg:#f8f9fb; --circle:#c6c6cb; --caption:#000;",
    en: {
      circle: "Prussian Coins",
      open: "Open Prussian Coins in VIKUS Viewer",
      alt: "Screenshot of Prussian Coins: coins stacked in columns by year",
      info: `1506 coins of Brandenburg-Prussian origin dating from 16th to 19th century made available in collaboration with the <a href="https://www.spsg.de/" ${ext}>Prussian Palaces and Gardens Foundation</a>.`,
    },
    de: {
      circle: "Preußische Münzen",
      open: "Preußische Münzen im VIKUS Viewer öffnen",
      alt: "Screenshot der Preußischen Münzen: Münzen, nach Jahren in Spalten gestapelt",
      info: `1506 Münzen brandenburgisch-preußischer Herkunft aus dem 16. bis 19. Jahrhundert, zugänglich gemacht in Zusammenarbeit mit der <a href="https://www.spsg.de/" ${ext}>Stiftung Preußische Schlösser und Gärten</a>.`,
    },
  },
  {
    url: "https://vikusviewer.fh-potsdam.de/vangogh/",
    image: "vangogh.webp", width: 1440, height: 960,
    style: "--bg:#eee8d5; --circle:#326f86; --circle-text:#eae2cb; --caption:#000;",
    en: {
      circle: "Vincent<br>van Gogh",
      open: "Open Vincent van Gogh in VIKUS Viewer",
      alt: "Screenshot of the Van Gogh collection: paintings and drawings grouped by year",
      info: `986 drawings and paintings by Vincent van Gogh (1853–90) from <a href="https://www.vangoghmuseum.nl/" ${ext}>Van Gogh Museum</a>.`,
    },
    de: {
      circle: "Vincent<br>van Gogh",
      open: "Vincent van Gogh im VIKUS Viewer öffnen",
      alt: "Screenshot der Van-Gogh-Sammlung: Gemälde und Zeichnungen, nach Jahren gruppiert",
      info: `986 Zeichnungen und Gemälde von Vincent van Gogh (1853–90) aus dem <a href="https://www.vangoghmuseum.nl/" ${ext}>Van Gogh Museum</a>.`,
    },
  },
  {
    url: "https://vikusviewer.fh-potsdam.de/artofthemarch/",
    image: "artofthemarch.webp", width: 1500, height: 1000,
    style: "--bg:#f6f7f9; --circle:#f53987; --caption:#000;",
    en: {
      circle: "Art of the March",
      open: "Open Art of the March in VIKUS Viewer",
      alt: "Screenshot of Art of the March: a dense grid of colourful protest signs",
      info: `5949 protest signs collected after the Boston Women’s March on January 21, 2017 made available in collaboration with <a href="https://web.northeastern.edu/nulab/art-of-the-march/" ${ext}>researchers from the Northeastern University</a>.`,
    },
    de: {
      circle: "Art of the March",
      open: "Art of the March im VIKUS Viewer öffnen",
      alt: "Screenshot von Art of the March: ein dichtes Raster bunter Protestschilder",
      info: `5949 Protestschilder, gesammelt nach dem Boston Women’s March am 21. Januar 2017, zugänglich gemacht in Zusammenarbeit mit <a href="https://web.northeastern.edu/nulab/art-of-the-march/" ${ext}>Forschenden der Northeastern University</a>.`,
    },
  },
];
