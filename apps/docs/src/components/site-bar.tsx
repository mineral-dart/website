import { SiteHeader, setCookie, siteHeaderLabels, siteHeaderLinks } from '@explainer/ui'

interface SiteBarProps {
  locale: string
  /** Same page in each locale; a locale without a page links to the landing home. */
  localeSwitchUrls?: Record<string, string>
  getStartedHref?: string | null
  appUrlOverrides?: Partial<Record<string, string>>
}

/** The shared top bar, wired to the docs locale pages. */
export function SiteBar({ locale, localeSwitchUrls = {}, getStartedHref, appUrlOverrides }: SiteBarProps) {
  const links = siteHeaderLinks(appUrlOverrides, locale)

  const toggleLocale = (next: string) => {
    setCookie('locale', next)
    window.location.href = localeSwitchUrls[next] ?? links.home
  }

  return (
    <SiteHeader
      links={links}
      labels={siteHeaderLabels(locale)}
      getStartedHref={getStartedHref ?? links.quickstart}
      locale={locale}
      onLocaleToggle={toggleLocale}
    />
  )
}
