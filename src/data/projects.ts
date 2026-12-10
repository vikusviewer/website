// The list "In use" on the start page. The projects are in projects.json,
// sorted from A to Z; names and links are the same in both languages.
// The short note behind a name is English there. Where the German page should
// say something else, add the German wording here.
import data from "./projects.json";
import type { Lang } from "../i18n/ui";

export type Project = { name: string; url: string; note?: string };
export const institutions: Project[] = data.institutions;
export const experiments: Project[] = data.experiments;

const notesDe: Record<string, string> = {
  "Demo with data from the Van Gogh Museum": "Demo mit Daten des Van Gogh Museums",
  "EPFL, team Vizards": "EPFL, Team Vizards",
  "FH Potsdam and University of Potsdam": "FH Potsdam und Universität Potsdam",
  "German Center for Art History Paris": "Deutsches Forum für Kunstgeschichte Paris",
  "HafenCity University and Archäologisches Museum Hamburg": "HafenCity Universität und Archäologisches Museum Hamburg",
  "Max Planck Institute for the History of Science": "Max-Planck-Institut für Wissenschaftsgeschichte",
  "Nicola Carboni, University of Geneva": "Nicola Carboni, Universität Genf",
  "Swedish National Archives": "Schwedisches Reichsarchiv",
  "Swedish National Heritage Board": "Schwedisches Zentralamt für Denkmalpflege",
  "UCLAB and Prussian Palaces and Gardens Foundation": "UCLAB und Stiftung Preußische Schlösser und Gärten",
  "University Library Erlangen-Nürnberg": "Universitätsbibliothek Erlangen-Nürnberg",
  "University of Bern": "Universität Bern",
  "University of Bern, Digital Humanities": "Universität Bern, Digital Humanities",
  "University of Hamburg": "Universität Hamburg",
  "University of Hamburg, CSMC": "Universität Hamburg, CSMC",
  "bzweig633, with NGA open data": "bzweig633, mit offenen Daten der NGA",
};

export function note(project: Project, lang: Lang): string | undefined {
  if (!project.note || lang === "en") return project.note;
  return notesDe[project.note] ?? project.note.replace(/ and partners$/, " und Partner").replace(/ and /g, " und ");
}
