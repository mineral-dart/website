import { useEffect, useState } from 'react'

export type Locale = 'en' | 'fr'

function readLocale(): Locale {
  const match = document.cookie.match(/(?:^|; )locale=([^;]*)/)
  const cookie = match?.[1]
  if (cookie === 'en' || cookie === 'fr') return cookie
  const browser = (navigator.language || '').split('-')[0]
  if (browser === 'en' || browser === 'fr') return browser
  return 'en'
}

const THUMBNAILS: Record<Locale, string> = {
  en: '/thumbnail.png',
  fr: '/thumbnails/fr/thumbnail.png',
}

function syncDocument(locale: Locale) {
  document.documentElement.lang = locale
  const selector = 'meta[property="og:image"], meta[name="twitter:image"]'
  document.querySelectorAll<HTMLMetaElement>(selector).forEach((meta) => {
    meta.content = THUMBNAILS[locale]
  })
}

export function useLocale(): Locale {
  const [locale, setLocale] = useState<Locale>('en')

  useEffect(() => {
    const initial = readLocale()
    setLocale(initial)
    syncDocument(initial)
    const onChange = (event: Event) => {
      const next = (event as CustomEvent<{ locale?: string }>).detail?.locale
      if (next === 'en' || next === 'fr') {
        setLocale(next)
        syncDocument(next)
      }
    }
    window.addEventListener('locale:change', onChange)
    return () => window.removeEventListener('locale:change', onChange)
  }, [])

  return locale
}
