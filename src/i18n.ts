// Zweisprachig: Deutsch ohne Präfix (/), Englisch unter /en/. Jede Seite hat eine Kennung (`page`), über die der
// Sprachwechsel das Gegenstück findet. Neue Seite: hier eintragen und in beiden Sprachen anlegen.
export type Lang = 'de' | 'en';
export const LANGS: Lang[] = ['de', 'en'];

export const ROUTES = {
  home: { de: '/', en: '/en/' },
  anyway: { de: '/projekte/anyway/', en: '/en/projects/anyway/' },
  aprs: { de: '/aprs/', en: '/en/aprs/' },
  atlas: { de: '/projekte/ukw-atlas/', en: '/en/projects/ukw-atlas/' },
  exam: { de: '/pruefung/', en: '/en/exam/' },
  about: { de: '/ueber-mich/', en: '/en/about/' },
  legal: { de: '/impressum/', en: '/en/legal-notice/' },
  contact: { de: '/kontakt/', en: '/en/contact/' },
  privacy: { de: '/datenschutz/', en: '/en/privacy/' },
} as const satisfies Record<string, Record<Lang, string>>;
export type PageId = keyof typeof ROUTES;

export const UI = {
  de: {
    tagline: 'Amateurfunk',
    navLabel: 'Hauptnavigation',
    groups: { overview: 'Übersicht', projects: 'Projekte', person: 'Person' },
    pages: { home: 'Start', anyway: 'Anyway', aprs: 'APRS', atlas: 'UKW Atlas OE', exam: 'Prüfungstrainer', about: 'Über mich', contact: 'Kontakt', legal: 'Impressum', privacy: 'Datenschutz' },
    switchTo: 'English',
    defaultDescription: 'Amateurfunkstation OE2PDR: Software, Anleitungen und Lernmaterial rund um den Amateurfunk.',
    homeTitle: 'OE2PDR – Amateurfunk',
  },
  en: {
    tagline: 'Amateur radio',
    navLabel: 'Main navigation',
    groups: { overview: 'Overview', projects: 'Projects', person: 'Person' },
    pages: { home: 'Home', anyway: 'Anyway', aprs: 'APRS', atlas: 'UKW Atlas OE', exam: 'Exam trainer', about: 'About me', contact: 'Contact', legal: 'Legal notice', privacy: 'Privacy' },
    switchTo: 'Deutsch',
    defaultDescription: 'Amateur radio station OE2PDR: software, guides and learning material for amateur radio.',
    homeTitle: 'OE2PDR – Amateur radio',
  },
} as const;

export const langOf = (path: string): Lang => (path === '/en' || path.startsWith('/en/') ? 'en' : 'de');
export const other = (lang: Lang): Lang => (lang === 'de' ? 'en' : 'de');
