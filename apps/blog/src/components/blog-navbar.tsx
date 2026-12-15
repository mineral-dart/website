import { useState, useEffect } from 'react'
import { SiteHeader, setCookie, siteHeaderLabels, siteHeaderLinks } from '@explainer/ui'

interface BlogNavbarProps {
  activePath: string
  appUrlOverrides?: Partial<Record<string, string>>
  locale: string
  localeSwitchUrls: Record<string, string>
}

export function BlogNavbar({ activePath, appUrlOverrides, locale: initialLocale, localeSwitchUrls }: BlogNavbarProps) {
  const isListing = activePath === '/' || activePath === ''
  const [locale, setLocale] = useState(initialLocale)

  useEffect(() => {
    if (!isListing) {
      setLocale(initialLocale)
      return
    }
    // On the listing page the server always renders with defaultLang.
    // Read the locale the inline script already detected from the cookie/browser.
    const detected = (window as any).__detectedLocale as string | undefined
    if (detected) setLocale(detected)

    const handleLocaleChange = (e: Event) => {
      setLocale((e as CustomEvent<{ locale: string }>).detail.locale)
    }
    window.addEventListener('locale:change', handleLocaleChange)
    return () => window.removeEventListener('locale:change', handleLocaleChange)
  }, [initialLocale])
  const links = siteHeaderLinks(appUrlOverrides, locale)

  const toggleLocale = (next: string) => {
    setCookie('locale', next)
    if (isListing) {
      setLocale(next)
      document.querySelectorAll<HTMLElement>('[data-locale]').forEach((el) => {
        el.style.display = el.dataset.locale === next ? '' : 'none'
      })
      window.dispatchEvent(new CustomEvent('locale:change', { detail: { locale: next } }))
      document.dispatchEvent(new Event('tags:filter'))
      return
    }
    const target = localeSwitchUrls[next]
    if (target) window.location.href = target
  }

  return (
    <SiteHeader
      links={links}
      labels={siteHeaderLabels(locale)}
      getStartedHref={links.quickstart}
      locale={locale}
      onLocaleToggle={toggleLocale}
    />
  )
}
