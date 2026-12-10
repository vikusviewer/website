// Everything the two languages share: the list of languages, the texts of the
// header and footer, and helpers for links between pages.

export const languages = { en: "English", de: "Deutsch" } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = "en";

export const ui = {
  en: {
    skip: "Skip to content",
    navMain: "Main",
    collections: "Collections",
    documentation: "Documentation",
    partnership: "Partnership",
    about: "About",
    aboutLong: "About",
    github: "VIKUS Viewer on GitHub",
    theme: "Switch theme",
    themeToLight: "Switch to light theme",
    themeToDark: "Switch to dark theme",
    language: "Language",
    credits:
      '<em>VIKUS Viewer</em> is <a href="https://github.com/vikusviewer" target="_blank" rel="noopener">open source software</a>. It grew out of the research project <a href="https://uclab.fh-potsdam.de/vikus/" target="_blank" rel="noopener">VIKUS</a> (2014–2017) at the <a href="https://uclab.fh-potsdam.de" target="_blank" rel="noopener">Urban Complexity Lab</a> of the <a href="https://www.fh-potsdam.de" target="_blank" rel="noopener">University of Applied Sciences Potsdam</a>.',
    project: "Project",
    roadmap: "Roadmap",
    contact: "Contact",
    contactLegal: "Contact and legal",
    terms: "Terms",
    imprint: "Imprint",
    privacy: "Privacy policy",
  },
  de: {
    skip: "Zum Inhalt springen",
    navMain: "Hauptnavigation",
    collections: "Sammlungen",
    documentation: "Dokumentation",
    partnership: "Partnerschaft",
    about: "Über",
    aboutLong: "Über das Projekt",
    github: "VIKUS Viewer auf GitHub",
    theme: "Farbschema wechseln",
    themeToLight: "Zum hellen Farbschema wechseln",
    themeToDark: "Zum dunklen Farbschema wechseln",
    language: "Sprache",
    credits:
      '<em>VIKUS Viewer</em> ist <a href="https://github.com/vikusviewer" target="_blank" rel="noopener">Open-Source-Software</a>. Er ist aus dem Forschungsprojekt <a href="https://uclab.fh-potsdam.de/vikus/" target="_blank" rel="noopener">VIKUS</a> (2014–2017) am <a href="https://uclab.fh-potsdam.de" target="_blank" rel="noopener">Urban Complexity Lab</a> der <a href="https://www.fh-potsdam.de" target="_blank" rel="noopener">Fachhochschule Potsdam</a> hervorgegangen.',
    project: "Projekt",
    roadmap: "Roadmap",
    contact: "Kontakt",
    contactLegal: "Kontakt und Rechtliches",
    terms: "Nutzungsbedingungen",
    imprint: "Impressum",
    privacy: "Datenschutz",
  },
} as const;

// Address of a page in a language: href("de", "/about") is "/de/about",
// href("en", "/about") is "/about". The start page is "/" and "/de/".
export function href(lang: Lang, path: string): string {
  const [page, hash = ""] = path.split("#");
  const anchor = hash ? "#" + hash : "";
  if (lang === defaultLang) return page + anchor;
  return (page === "/" ? "/" + lang + "/" : "/" + lang + page) + anchor;
}
