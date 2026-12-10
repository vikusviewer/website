import { defineConfig } from "astro/config";

// Plain static output. "preserve" keeps the addresses the site has always had:
// src/pages/about.astro becomes /about.html, which GitHub Pages serves as /about.
export default defineConfig({
  site: "https://vikusviewer.org",
  build: { format: "preserve" },
  compressHTML: false,
  devToolbar: { enabled: false },
});
