import { SiteHeader, setCookie, siteHeaderLabels, siteHeaderLinks } from '@explainer/ui'
import { useLocale } from '../../lib/landing/use-locale'

export interface LandingHeaderProps {
  appUrlOverrides?: Partial<Record<string, string>>
}

export function LandingHeader({ appUrlOverrides }: LandingHeaderProps) {
  const locale = useLocale()

  const toggle = (next: string) => {
    setCookie('locale', next)
    document.documentElement.lang = next
    window.dispatchEvent(new CustomEvent('locale:change', { detail: { locale: next } }))
  }

  return (
    <SiteHeader
      links={siteHeaderLinks(appUrlOverrides, locale)}
      labels={siteHeaderLabels(locale)}
      getStartedHref="/#build"
      locale={locale}
      onLocaleToggle={toggle}
    />
  )
}
