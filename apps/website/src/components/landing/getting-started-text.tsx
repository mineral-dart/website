import { useLocale } from '../../lib/landing/use-locale'
import { useTranslations } from '../../i18n/utils'

const CHIPS = ['Dart ≥ 3.9', 'MIT', 'pub.dev']

export function BuildIntro() {
  const t = useTranslations(useLocale())

  return (
    <div className="flex flex-col gap-[18px]">
      <span className="font-mono text-[11px] leading-none font-medium tracking-[.14em] text-deep-muted uppercase">
        {t('build.eyebrow')}
      </span>
      <h2 className="text-[clamp(44px,5.6vw,72px)] leading-[.95] font-medium tracking-[-.045em] text-white">
        {t('build.heading')}
      </h2>
      <p className="max-w-[26em] text-deep-muted">{t('build.lead')}</p>
      <ul className="flex flex-wrap gap-1.5">
        {CHIPS.map((chip) => (
          <li
            key={chip}
            className="rounded-[3px] border border-deep-border px-2 py-1.5 font-mono text-[10.5px] leading-none font-medium tracking-[.1em] text-deep-foreground uppercase"
          >
            {chip}
          </li>
        ))}
      </ul>
    </div>
  )
}

const STEPS = {
  install: ['01', 'build.install.title', 'build.install.body'],
  command: ['02', 'build.command.title', 'build.command.body'],
  start: ['03', 'build.start.title', 'build.start.body'],
} as const

export function StepText({ step }: { step: keyof typeof STEPS }) {
  const t = useTranslations(useLocale())
  const [num, title, body] = STEPS[step]

  return (
    <div className="flex flex-col gap-2 border-r border-border p-6 max-[900px]:border-r-0 max-[900px]:border-b max-[900px]:px-5">
      <span className="font-mono text-[11px] leading-none font-medium tracking-[.14em] text-accent-text uppercase">
        {num}
      </span>
      <h3 className="text-[19px] font-medium tracking-[-.01em]">{t(title)}</h3>
      <p className="text-sm text-muted-foreground">{t(body)}</p>
    </div>
  )
}
