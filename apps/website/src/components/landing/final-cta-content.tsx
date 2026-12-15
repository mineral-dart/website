import { useLocale } from '../../lib/landing/use-locale'
import { useTranslations } from '../../i18n/utils'

const button =
  'inline-flex items-center gap-2.5 border px-[18px] py-3.5 text-sm leading-none font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'

export function FinalCtaContent({ discordUrl }: { discordUrl: string }) {
  const t = useTranslations(useLocale())

  return (
    <>
      <h2 className="text-[clamp(36px,5.4vw,68px)] leading-none font-medium tracking-[-.045em]">
        {t('final.a')}
        <br />
        <em className="text-accent-text not-italic">{t('final.b')}</em>
      </h2>
      <div className="flex flex-wrap justify-center gap-2.5">
        <a href="#build" className={`${button} border-primary bg-primary text-primary-foreground hover:brightness-110`}>
          {t('final.cta')}
        </a>
        <a href={discordUrl} className={`${button} border-border bg-card text-foreground hover:border-foreground`}>
          {t('final.discord')}
        </a>
      </div>
    </>
  )
}
