import { defineConfig } from "astro/config";

// Plain static output. "preserve" keeps the addresses the site has always had:
// src/pages/terms.astro becomes /terms.html, which GitHub Pages serves as /terms.

// About, roadmap and partnership were pages of their own until December 2026.
// They are sections of the start page now; the old addresses lead there.
const sections = ["about", "roadmap", "partnership"];
const redirects = Object.fromEntries(
  sections.flatMap((s) => [[`/${s}`, `/#${s}`], [`/de/${s}`, `/de/#${s}`]]),
);

export default defineConfig({
  site: "https://vikusviewer.org",
  build: { format: "preserve" },
  redirects,
  compressHTML: false,
  devToolbar: { enabled: false },
});
