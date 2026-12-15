// Everything the two languages share: the list of languages, the texts of the
// header and footer, and helpers for links between pages.

export const languages = { en: "English", de: "Deutsch" } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = "en";

// Address of the newsletter sign-up (a Cloudflare Worker). While it is empty,
// the sign-up form in the footer is not shown.
export const newsletterEndpoint = "https://newsletter.vikusviewer.org/subscribe";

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
    discussions: "Discussions",
    theme: "Switch theme",
    themeToLight: "Switch to light theme",
    themeToDark: "Switch to dark theme",
    language: "Language",
    credits:
      '<em>VIKUS Viewer</em> was designed and developed by Christopher Pietsch and is <a href="https://github.com/vikusviewer" target="_blank" rel="noopener">open source software on GitHub</a>. It is based on the visualization code behind <a href="https://uclab.fh-potsdam.de/fw4/en/" target="_blank" rel="noopener">Past Visions</a>, a collaborative effort by Katrin Glinka, Christopher Pietsch and Marian Dörk at the <a href="https://uclab.fh-potsdam.de" target="_blank" rel="noopener">Urban Complexity Lab</a> of the <a href="https://www.fh-potsdam.de" target="_blank" rel="noopener">University of Applied Sciences Potsdam</a> during the research project <a href="https://uclab.fh-potsdam.de/vikus/" target="_blank" rel="noopener">VIKUS</a> (2014–2017).',
    project: "Project",
    roadmap: "Roadmap",
    contact: "Contact",
    contactLegal: "Contact and legal",
    terms: "Terms",
    imprint: "Imprint",
    privacy: "Privacy policy",
    newsletter: "Newsletter",
    newsletterText: "News about VIKUS Viewer, a few times a year.",
    newsletterEmail: "Email address",
    newsletterPlaceholder: "you@example.org",
    newsletterSubmit: "Subscribe",
    newsletterNote: 'We send you an email to confirm. You can unsubscribe at any time. See the <a href="/privacy#newsletter">privacy policy</a>.',
    newsletterSending: "Sending …",
    newsletterDone: "Almost done. Please confirm with the link in the email we just sent you.",
    newsletterError: "That did not work. Please try again later or write to hello@vikusviewer.org.",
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
    discussions: "Diskussionen",
    theme: "Farbschema wechseln",
    themeToLight: "Zum hellen Farbschema wechseln",
    themeToDark: "Zum dunklen Farbschema wechseln",
    language: "Sprache",
    credits:
      '<em>VIKUS Viewer</em> wurde von Christopher Pietsch gestaltet und entwickelt und ist <a href="https://github.com/vikusviewer" target="_blank" rel="noopener">Open-Source-Software auf GitHub</a>. Er beruht auf dem Visualisierungscode von <a href="https://uclab.fh-potsdam.de/fw4/" target="_blank" rel="noopener">Past Visions</a>, einer gemeinsamen Arbeit von Katrin Glinka, Christopher Pietsch und Marian Dörk am <a href="https://uclab.fh-potsdam.de" target="_blank" rel="noopener">Urban Complexity Lab</a> der <a href="https://www.fh-potsdam.de" target="_blank" rel="noopener">Fachhochschule Potsdam</a> im Forschungsprojekt <a href="https://uclab.fh-potsdam.de/vikus/" target="_blank" rel="noopener">VIKUS</a> (2014–2017).',
    project: "Projekt",
    roadmap: "Roadmap",
    contact: "Kontakt",
    contactLegal: "Kontakt und Rechtliches",
    terms: "Nutzungsbedingungen",
    imprint: "Impressum",
    privacy: "Datenschutz",
    newsletter: "Newsletter",
    newsletterText: "Neuigkeiten zum VIKUS Viewer, mehrmals im Jahr.",
    newsletterEmail: "E-Mail-Adresse",
    newsletterPlaceholder: "name@beispiel.org",
    newsletterSubmit: "Anmelden",
    newsletterNote: 'Sie erhalten eine E-Mail zur Bestätigung. Abmelden können Sie sich jederzeit. Mehr in der <a href="/de/privacy#newsletter">Datenschutzerklärung</a>.',
    newsletterSending: "Wird gesendet …",
    newsletterDone: "Fast geschafft. Bitte bestätigen Sie die Anmeldung über den Link in der E-Mail, die wir Ihnen gerade geschickt haben.",
    newsletterError: "Das hat nicht geklappt. Bitte versuchen Sie es später noch einmal oder schreiben Sie an hello@vikusviewer.org.",
  },
} as const;

// Address of a page in a language: href("de", "/terms") is "/de/terms",
// href("en", "/terms") is "/terms". The start page is "/" and "/de/", and a
// section of it is href("de", "/#about"), which is "/de/#about".
export function href(lang: Lang, path: string): string {
  const [page, hash = ""] = path.split("#");
  const anchor = hash ? "#" + hash : "";
  if (lang === defaultLang) return page + anchor;
  return (page === "/" ? "/" + lang + "/" : "/" + lang + page) + anchor;
}
