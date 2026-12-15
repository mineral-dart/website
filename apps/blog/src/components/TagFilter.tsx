import { useEffect, useState } from 'react';
import { useTranslations } from '../i18n/utils';

type Tag = { name: string; count: number }

interface TagFilterProps {
  /** Tags of the published posts, per post locale. */
  tagsByLocale: Record<string, Tag[]>
  initialTags?: string[]
  /** Server-rendered locale; the listing switches to the visitor's locale on the client. */
  locale?: string
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  )
}

function readURL() {
  const params = new URLSearchParams(window.location.search)
  const tags = params.get('tags')?.split(',').filter(Boolean) ?? []
  const q = params.get('q') ?? ''
  return { tags, q }
}

function writeURL(selectedTags: string[], query: string) {
  const params = new URLSearchParams()
  if (selectedTags.length > 0) params.set('tags', selectedTags.join(','))
  if (query) params.set('q', query)
  const search = params.toString()
  const url = `${window.location.pathname}${search ? `?${search}` : ''}`
  window.history.replaceState(null, '', url)
}

export function TagFilter({ tagsByLocale, initialTags = [], locale: initialLocale = 'fr' }: TagFilterProps) {
  const [locale, setLocale] = useState(initialLocale)
  const t = useTranslations(locale)
  // Same fallback as the listing: a locale with no post shows the default locale's posts.
  const tags = tagsByLocale[locale] ?? tagsByLocale[initialLocale] ?? []
  const [selectedTags, setSelectedTags] = useState<string[]>(initialTags)
  const [query, setQuery] = useState<string>('')

  useEffect(() => {
    const { tags: urlTags, q } = readURL()
    if (urlTags.length > 0) setSelectedTags(urlTags)
    if (q) setQuery(q)
  }, [])

  function toggleTag(tag: string) {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    )
  }

  const [visibleCount, setVisibleCount] = useState<number | null>(null)
  // Recount when the listing switches locale: cards of the other locale are hidden.
  const [localeTick, setLocaleTick] = useState(0)

  useEffect(() => {
    const detected = (window as any).__detectedLocale as string | undefined
    if (detected) setLocale(detected)
    const onLocale = (e: Event) => {
      const next = (e as CustomEvent<{ locale?: string }>).detail?.locale
      if (next) setLocale(next)
      setLocaleTick((n) => n + 1)
    }
    window.addEventListener('locale:change', onLocale)
    return () => window.removeEventListener('locale:change', onLocale)
  }, [])
  const hasActiveFilter = selectedTags.length > 0 || query.trim().length > 0

  useEffect(() => {
    const cards = document.querySelectorAll<HTMLElement>('[data-tags]')
    const normalizedQuery = query.toLowerCase().trim()
    let count = 0

    cards.forEach((card) => {
      const cardTags: string[] = JSON.parse(card.dataset.tags ?? '[]')
      const matchesTags =
        selectedTags.length === 0 || cardTags.some((t) => selectedTags.includes(t))

      const matchesQuery =
        !normalizedQuery ||
        (card.dataset.title ?? '').toLowerCase().includes(normalizedQuery) ||
        (card.dataset.description ?? '').toLowerCase().includes(normalizedQuery)

      const visible = matchesTags && matchesQuery
      card.hidden = !visible
      if (visible && card.style.display !== 'none') count++
    })

    setVisibleCount(count)
    writeURL(selectedTags, query)
    window.dispatchEvent(new Event('tags:filter'))
  }, [selectedTags, query, localeTick])

  return (
    <>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 border-b border-border px-12 py-5 max-[900px]:px-5">
        <label className="relative w-full max-w-xs">
          <span className="sr-only">{t('tagFilter.placeholder')}</span>
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('tagFilter.placeholder')}
            className="h-9 w-full rounded-[5px] border border-border bg-transparent pr-3 pl-9 text-[13px] text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-primary"
          />
        </label>

        {tags.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {tags.map((tag) => {
              const active = selectedTags.includes(tag.name)
              return (
                <button
                  key={tag.name}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleTag(tag.name)}
                  className={`cursor-pointer border px-2.5 py-1.5 font-mono text-[11px] leading-none tracking-[.14em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    active
                      ? 'border-accent-text text-accent-text'
                      : 'border-border text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {tag.name}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {hasActiveFilter && visibleCount === 0 && (
        <p className="border-b border-border px-12 py-20 text-center text-muted-foreground max-[900px]:px-5">{t('index.noResults')}</p>
      )}
    </>
  )
}
