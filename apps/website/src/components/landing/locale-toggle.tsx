import { setCookie } from '@explainer/ui'
import { useLocale, type Locale } from '../../lib/landing/use-locale'
import { useTranslations } from '../../i18n/utils'

export function LocaleToggle() {
  const locale = useLocale()
  const t = useTranslations(locale)
  const next: Locale = locale === 'en' ? 'fr' : 'en'

  const toggle = () => {
    setCookie('locale', next)
    document.documentElement.lang = next
    window.dispatchEvent(new CustomEvent('locale:change', { detail: { locale: next } }))
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`${t('nav.language')}: ${next.toUpperCase()}`}
      className="flex h-full items-center border-l border-border px-4 font-mono text-[13px] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
    >
      <span className={locale === 'en' ? 'font-semibold text-foreground' : ''}>EN</span>
      <span className="px-1 text-border">/</span>
      <span className={locale === 'fr' ? 'font-semibold text-foreground' : ''}>FR</span>
    </button>
  )
}
