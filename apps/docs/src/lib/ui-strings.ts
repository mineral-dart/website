export interface DocsStrings {
  search: string
  menu: string
  onThisPage: string
  contributors: string
  sponsors: string
  previous: string
  next: string
}

const strings: Record<'fr' | 'en', DocsStrings> = {
  fr: {
    search: 'Rechercher',
    menu: 'Menu',
    onThisPage: 'Sur cette page',
    contributors: 'Contributeurs',
    sponsors: 'Sponsors',
    previous: 'Précédent',
    next: 'Suivant',
  },
  en: {
    search: 'Search',
    menu: 'Menu',
    onThisPage: 'On this page',
    contributors: 'Contributors',
    sponsors: 'Sponsors',
    previous: 'Previous',
    next: 'Next',
  },
}

/** Labels of the docs chrome (header, TOC, pagination, footer); French by default. */
export function docsStrings(locale: string): DocsStrings {
  return strings[locale as 'fr' | 'en'] ?? strings.fr
}
