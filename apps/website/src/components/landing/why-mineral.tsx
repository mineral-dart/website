import { Icon } from '@iconify/react'
import { useLocale } from '../../lib/landing/use-locale'
import { useTranslations } from '../../i18n/utils'

const REASONS = [
  ['openSource', 'lucide:lock-open'],
  ['dart', 'lucide:flame'],
  ['light', 'lucide:activity'],
  ['modular', 'lucide:box'],
  ['hmr', 'lucide:zap'],
  ['api', 'lucide:feather'],
] as const

// Border rules: 3 columns from 901px, 2 from 601px, 1 below; no double rule on the column frame.
const cell = [
  'flex min-w-0 flex-col gap-1.5 border-b border-border px-5 py-7 min-[901px]:px-[26px]',
  'min-[601px]:max-[900px]:odd:border-r min-[601px]:max-[900px]:nth-last-[-n+2]:border-b-0',
  'min-[901px]:not-nth-[3n]:border-r min-[901px]:nth-last-[-n+3]:border-b-0',
  'max-[600px]:last:border-b-0',
].join(' ')

export function WhyMineral() {
  const t = useTranslations(useLocale())

  return (
    <>
      <div className="border-b border-border px-5 pt-16 pb-9 min-[901px]:px-12 min-[901px]:pt-[88px] min-[901px]:pb-12">
        <span className="font-mono text-[11px] leading-none font-medium tracking-[.14em] text-accent-text uppercase">
          {t('why.eyebrow')}
        </span>
        <h2 className="mt-4 max-w-[15em] text-[clamp(32px,4.4vw,52px)] leading-[1.04] font-medium tracking-[-.035em]">
          {t('why.heading')}
        </h2>
      </div>
      <div className="grid grid-cols-1 border-b border-border min-[601px]:grid-cols-2 min-[901px]:grid-cols-3">
        {REASONS.map(([reason, icon]) => (
          <article key={reason} className={cell}>
            <div className="flex items-center gap-2.5">
              <Icon icon={icon} className="size-[18px] shrink-0 text-accent-text" aria-hidden="true" />
              <h3 className="text-[17px] font-medium tracking-[-.01em]">{t(`why.${reason}.title`)}</h3>
            </div>
            <span className="font-mono text-[11px] tracking-[.14em] text-muted-foreground uppercase">
              {t(`why.${reason}.sub`)}
            </span>
            <p className="mt-3 text-[14.5px] leading-normal text-muted-foreground">{t(`why.${reason}.body`)}</p>
          </article>
        ))}
      </div>
    </>
  )
}
