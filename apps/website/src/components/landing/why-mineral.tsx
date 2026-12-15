import type { ReactNode } from 'react'
import { useLocale } from '../../lib/landing/use-locale'
import { useTranslations } from '../../i18n/utils'
import { docsPageHref, type DocsPage } from '../../lib/landing/docs-link'

const REASONS = [
  ['test', 'testing'],
  ['cache', 'cache'],
  ['data', 'serverOrPrivate'],
  ['deploy', 'deployment'],
] as const satisfies readonly (readonly [string, DocsPage])[]

type Reason = (typeof REASONS)[number][0]

const cell =
  'flex min-w-0 flex-col border-b border-border last:border-b-0 min-[901px]:odd:border-r min-[901px]:nth-[n+3]:border-b-0'
const text = 'flex flex-col gap-2.5 px-5 py-7 min-[901px]:px-[26px]'
const link =
  'mt-1 w-max font-mono text-[11px] font-medium tracking-[.14em] text-muted-foreground uppercase transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'

interface Props {
  docsUrl: string
  testCode?: ReactNode
  cacheCode?: ReactNode
  dataCode?: ReactNode
  deployCode?: ReactNode
}

export function WhyMineral({ docsUrl, testCode, cacheCode, dataCode, deployCode }: Props) {
  const locale = useLocale()
  const t = useTranslations(locale)
  const code: Record<Reason, ReactNode> = { test: testCode, cache: cacheCode, data: dataCode, deploy: deployCode }

  return (
    <>
      <div className="border-b border-border px-5 pt-16 pb-9 min-[901px]:px-12 min-[901px]:pt-[88px] min-[901px]:pb-12">
        <span className="font-mono text-[11px] leading-none font-medium tracking-[.14em] text-accent-text uppercase">
          {t('why.eyebrow')}
        </span>
        <h2 className="mt-4 max-w-[15em] text-[clamp(32px,4.4vw,52px)] leading-[1.04] font-medium tracking-[-.035em]">
          {t('why.heading')}
        </h2>
        <p className="mt-4 max-w-[36em] text-muted-foreground">{t('why.lead')}</p>
      </div>
      <div className="grid grid-cols-1 border-b border-border min-[901px]:grid-cols-2">
        {REASONS.map(([reason, page], index) => (
          <article key={reason} className={cell}>
            <div className={text}>
              <span className="font-mono text-[11px] tracking-[.14em] text-accent-text uppercase">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 id={`why-${reason}-title`} className="text-xl font-medium tracking-[-.01em]">
                {t(`why.${reason}.title`)}
              </h3>
              <p className="text-[14.5px] text-muted-foreground">{t(`why.${reason}.body`)}</p>
              <a
                href={docsPageHref(docsUrl, locale, page)}
                aria-describedby={`why-${reason}-title`}
                className={link}
              >
                {t('why.link')}
              </a>
            </div>
            <div className="flex min-w-0 flex-1 flex-col border-t border-border">{code[reason]}</div>
          </article>
        ))}
      </div>
    </>
  )
}
