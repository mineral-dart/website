export interface Author {
  name: string
  title: string
  avatar: string
  href?: string
}

interface AuthorEntry extends Omit<Author, 'title'> {
  /** Role shown under the name, per locale; `en` is the fallback. */
  title: { en: string } & Record<string, string>
}

export const authors: Record<string, AuthorEntry> = {
  leadcode_dev: {
    name: 'Baptiste Parmantier',
    title: { en: 'Creator of Mineral', fr: 'Créateur de Mineral' },
    avatar: 'https://avatars.githubusercontent.com/u/8946317?v=4',
    href: 'https://github.com/LeadcodeDev',
  },
}

/** The author with their role in `locale`, English when that locale has none. */
export function getAuthor(id: string, locale = 'en'): Author | undefined {
  const entry = authors[id]
  if (!entry) return undefined
  return { ...entry, title: entry.title[locale] ?? entry.title.en }
}
