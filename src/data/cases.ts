// Case study pages, at /work/<slug>/.
//
// A locked page exists only as an encrypted file in public/locked/<slug>.bin. The
// site shows a password field for it and nothing else. A public page has its content
// in src/cases/<slug>.json. `npm run case:open <slug>` turns a locked page into a
// public one (see the README).

export const cases = [
  'perrin-court-capital',
  'british-pilgrimage-trust',
  'the-fibromyalgia-clinic',
  'echo-technology',
] as const;

export type CaseSlug = (typeof cases)[number];

export interface CasePage {
  title: string;
  html: string;
}

const files = import.meta.glob<CasePage>('../cases/*.json', { eager: true, import: 'default' });

/** Public case study pages, by slug. */
export const openCases = new Map<string, CasePage>(
  Object.entries(files).map(([path, page]) => [path.slice(path.lastIndexOf('/') + 1, -'.json'.length), page]),
);

/** True once a case study is public, so the homepage card can link to it. */
export const isOpen = (slug: string) => openCases.has(slug);
