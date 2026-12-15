import type { ReactNode } from 'react'
import { useLocale } from '../../lib/landing/use-locale'
import { useTranslations } from '../../i18n/utils'
import { docsHomeHref } from '../../lib/landing/docs-link'

export function FeatureCard({ title, mock, decorative = false }: { title: ReactNode; mock: ReactNode; decorative?: boolean }) {
  return (
    <article className="col-span-2 flex min-w-0 flex-col gap-[22px] border-r border-b border-border px-[26px] pt-[26px] pb-7 max-[900px]:col-span-6 max-[900px]:border-r-0 max-[900px]:px-5">
      <h3 className="text-[15.5px] leading-[1.55] font-normal text-muted-foreground">{title}</h3>
      <div className="mt-auto min-w-0 font-mono text-xs leading-normal text-foreground" aria-hidden={decorative || undefined}>
        {mock}
      </div>
    </article>
  )
}

export function FeaturesIntro({ docsUrl }: { docsUrl: string }) {
  const locale = useLocale()
  const t = useTranslations(locale)

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-6 border-b border-border px-12 pt-[88px] pb-12 max-[900px]:grid-cols-1 max-[900px]:px-5 max-[900px]:pt-16 max-[900px]:pb-8">
      <div>
        <span className="font-mono text-[11px] leading-none font-medium tracking-[.14em] text-accent-text uppercase">
          {t('features.eyebrow')}
        </span>
        <h2 className="mt-4 max-w-[15em] text-[clamp(32px,4.4vw,52px)] leading-[1.04] font-medium tracking-[-.035em]">
          {t('features.heading')}
        </h2>
        <p className="mt-4 max-w-[36em] text-muted-foreground">{t('features.lead')}</p>
      </div>
      <a
        href={docsHomeHref(docsUrl, locale)}
        className="inline-flex w-max items-center gap-2.5 rounded-[5px] border border-border bg-card px-[18px] py-3.5 text-sm leading-none font-semibold transition-[border-color] hover:border-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {t('features.link')}
      </a>
    </div>
  )
}

const ROUTES = [
  ['open_feedback', 'FeedbackButton'],
  ['poll_vote', 'PollVoteButton'],
  ['feedback_modal', 'FeedbackModal'],
] as const

const ROW = 'grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 border-b border-border py-[5px] last:border-b-0 [&>span]:truncate'

export function ComponentsCard() {
  const t = useTranslations(useLocale())

  return (
    <FeatureCard
      title={
        <>
          <b className="font-semibold text-foreground">{t('features.components.title')}</b>{' '}
          {t('features.components.before')} <code className="font-mono text-foreground">customId</code>
          {t('features.components.after')}
        </>
      }
      mock={
        <div>
          <div className={ROW}>
            <span className="text-muted-foreground">customId</span>
            <span />
            <span className="text-muted-foreground">handler</span>
          </div>
          {ROUTES.map(([id, handler]) => (
            <div key={id} className={ROW}>
              <span>{id}</span>
              <span className="text-accent-text">→</span>
              <span>{handler}</span>
            </div>
          ))}
        </div>
      }
    />
  )
}
