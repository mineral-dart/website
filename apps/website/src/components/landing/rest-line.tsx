import { useLocale } from '../../lib/landing/use-locale'
import { useTranslations } from '../../i18n/utils'

export function RestLine() {
  const t = useTranslations(useLocale())

  return (
    <p className="text-[clamp(32px,4.6vw,56px)] leading-[1.1] font-light tracking-[-.035em] text-muted-foreground">
      {t('rest.a')} <em className="font-medium text-foreground not-italic">{t('rest.b')}</em>
    </p>
  )
}
