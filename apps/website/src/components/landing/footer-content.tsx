import { useLocale } from '../../lib/landing/use-locale'
import { useTranslations } from '../../i18n/utils'
import { PixelGem } from './pixel-gem'

export function FooterContent() {
  const t = useTranslations(useLocale())

  return (
    <>
      <span>{t('final.copyright')}</span>
      <span className="flex items-center gap-2">
        <PixelGem className="h-[13px] w-[9px]" />
        {t('final.tagline')}
      </span>
    </>
  )
}
