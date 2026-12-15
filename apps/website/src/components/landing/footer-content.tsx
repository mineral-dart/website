import { SiteFooter } from '@explainer/ui'
import { useLocale } from '../../lib/landing/use-locale'
import { useTranslations } from '../../i18n/utils'

export function FooterContent() {
  const t = useTranslations(useLocale())

  return <SiteFooter copyright={t('final.copyright')} tagline={t('final.tagline')} />
}
