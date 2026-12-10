// Chapters of the documentation and the code examples both languages share.
// The examples were tested with vikus-viewer (main) and vikus-viewer-script 2.1.4.

import type { Lang } from "../i18n/ui";

export const chapters = ["index", "tutorial", "data", "images", "config", "viewer"] as const;
export type Chapter = (typeof chapters)[number];

export const docsUi: Record<Lang, { docs: string; pager: string; chapters: Record<Chapter, string> }> = {
  en: {
    docs: "Documentation",
    pager: "Previous and next chapter",
    chapters: {
      index: "Documentation",
      tutorial: "Tutorial: your collection in VIKUS Viewer",
      data: "Data: data.csv and the other files",
      images: "Images: vikus-viewer-script",
      config: "Configuration: config.json",
      viewer: "The viewer: layouts, filters and links",
    },
  },
  de: {
    docs: "Dokumentation",
    pager: "Vorheriges und nächstes Kapitel",
    chapters: {
      index: "Dokumentation",
      tutorial: "Tutorial: Ihre Sammlung im VIKUS Viewer",
      data: "Daten: data.csv und die anderen Dateien",
      images: "Bilder: vikus-viewer-script",
      config: "Konfiguration: config.json",
      viewer: "Der Viewer: Layouts, Filter und Links",
    },
  },
};

export const code = {
  folder: `
vikus-viewer/
├── index.html
├── css/  js/  font/  img/
└── data/
    ├── config.json
    ├── data.csv
    ├── timeline.csv
    ├── info.md
    ├── sprites/
    ├── 1024/
    └── 4096/
`,

  getViewer: `
git clone https://github.com/vikusviewer/vikus-viewer
cd vikus-viewer
mkdir data
`,

  dataCsv: `
id,year,keywords,_title,_artist,_technique,_link
A-001,1885,"Landscape,Painting",Field near Potsdam,Anna Example,Oil on canvas,https://example.org/A-001
A-002,1885,"Portrait,Drawing",Head of a woman,Ben Sample,Pencil on paper,https://example.org/A-002
A-003,1887,"Landscape,Drawing",Trees by the river,Anna Example,Chalk on paper,https://example.org/A-003
`,

  runScript: `
npx vikus-viewer-script "/path/to/your/images/*.jpg"
`,

  scriptOutput: `
data/
├── 1024/      one image per object, 1024 px on the long side
├── 4096/      one image per object, 4096 px on the long side
├── sprites/   spritesheet.json and the sprite images
└── tmp/       working files, can be deleted
`,

  config: `
{
  "project": { "name": "My collection" },
  "loader": {
    "items": "data/data.csv",
    "timeline": "data/timeline.csv",
    "info": "data/info.md",
    "layouts": [
      { "title": "Time", "type": "group", "groupKey": "year" }
    ],
    "textures": {
      "medium": { "url": "data/sprites/spritesheet.json", "size": 128 },
      "detail": { "url": "data/1024/", "size": 1024 },
      "big": { "url": "data/4096/", "size": 4096 }
    }
  },
  "style": {
    "fontColor": "#2d3b43",
    "fontColorActive": "#ffffff",
    "fontBackground": "#295b71",
    "textShadow": "1px 1px 0px #ffffff",
    "canvasBackground": "#f4f1ea",
    "timelineBackground": "#ffffff",
    "timelineFontColor": "#000000",
    "detailBackground": "#eeeeee",
    "infoBackground": "#33444c",
    "infoFontColor": "#ffffff",
    "searchbarBackground": "#295b71"
  },
  "projection": { "columns": 4 },
  "detail": {
    "structure": [
      { "name": "Title", "source": "_title", "display": "wide", "type": "text" },
      { "name": "Artist", "source": "_artist", "display": "column", "type": "text" },
      { "name": "Year", "source": "_year", "display": "column", "type": "text" },
      { "name": "Technique", "source": "_technique", "display": "column", "type": "text" },
      { "name": "Keywords", "source": "_keywords", "display": "wide", "type": "keywords" },
      { "name": "Catalogue", "source": "_link", "display": "column", "type": "link" }
    ]
  }
}
`,

  timelineCsv: `
year,titel,text,extra
1885,First exhibition,A short text that appears when zooming in,A longer text that appears at the highest zoom level
`,

  infoMd: `
# My collection

A few sentences about the collection, where it comes from and who to contact.
`,

  serve: `
cd vikus-viewer
python3 -m http.server 8000
`,

  serveNode: `
npx serve
`,

  hosted: `
https://viewer.vikusviewer.org/?config=https://example.org/collection/data/config.json
`,

  install: `
npm install -g vikus-viewer-script
vikus-viewer-script "/path/to/your/images/*.jpg"
`,

  clone: `
git clone https://github.com/vikusviewer/vikus-viewer-script
cd vikus-viewer-script
npm install
node bin/textures.js "/path/to/your/images/*.jpg"
`,

  globs: `
vikus-viewer-script "/path/to/images/*.jpg"                # all JPEGs in one folder
vikus-viewer-script "/path/to/images/*.+(jpg|jpeg|png)"    # several formats
vikus-viewer-script "/path/to/images/**/*.jpg"             # including subfolders
vikus-viewer-script "/path/to/images/*.jpg" --output /path/to/vikus-viewer/data
`,

  similarity: `
cd vikus-viewer-script/similarity-js
npm install
node tsne.js -i /path/to/data/1024    # writes tsne.csv
node umap.js -i /path/to/data/1024    # writes umap.csv
`,

  layoutCsv: `
id,x,y
A-001,-0.317,0.002
A-002,0.740,0.338
A-003,-0.214,-0.599
`,

  layouts: `
"layouts": [
  { "title": "Time", "type": "group", "groupKey": "year" },
  { "title": "Technique", "type": "group", "groupKey": "_technique", "columns": 6 },
  { "space": true },
  { "title": "Similarity", "url": "data/tsne.csv", "scale": 0.8 }
]
`,

  textures: `
"textures": {
  "medium": { "url": "data/sprites/spritesheet.json", "size": 128 },
  "detail": { "url": "data/1024/", "size": 1024 },
  "big": { "csv": "_big_url", "size": 4096 }
}
`,

  bigCsv: `
id,imagenum,_big_url
42,3,https://example.org/a.jpg|https://example.org/b.jpg|https://example.org/c.jpg
99,1,https://example.org/only.jpg
`,

  detailFunction: `
{
  "name": "Dimensions",
  "source": "column._width + ' mm × ' + column._height + ' mm'",
  "display": "column",
  "type": "function"
}
`,

  hierarchical: `
"filter": { "type": "hierarchical" }
`,

  crossfilter: `
"filter": {
  "type": "crossfilter",
  "dimensions": [
    { "label": "Technique", "source": "_technique" },
    { "label": "Artist", "source": "_artist" }
  ]
}
`,

  shareUrl: `
https://example.org/collection/#mode=Similarity&filter=Landscape,Drawing&ids=A-003
`,

  iframe: `
<iframe src="https://example.org/collection/#ui=0" width="100%" height="600" style="border:0"></iframe>
`,
};
