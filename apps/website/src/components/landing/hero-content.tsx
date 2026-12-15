import { useEffect, useRef, useState } from 'react'
import { useLocale } from '../../lib/landing/use-locale'
import { useTranslations } from '../../i18n/utils'
import { PixelGem } from '@explainer/ui'

const INSTALL_COMMAND = 'dart pub add mineral'
const COPIED_RESET_MS = 1600

const button =
  'inline-flex items-center gap-2.5 rounded-[5px] border px-[18px] py-3.5 text-sm leading-none font-semibold transition-[filter,border-color] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'

export interface HeroContentProps {
  changelogUrl: string
  githubUrl: string
}

export function HeroContent({ changelogUrl, githubUrl }: HeroContentProps) {
  const t = useTranslations(useLocale())
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(INSTALL_COMMAND)
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), COPIED_RESET_MS)
    } catch {
      // clipboard unavailable: the command stays selectable on the page
    }
  }

  return (
    <section className="grid grid-cols-1 gap-7 px-12 pt-24 pb-10 max-[900px]:px-5 max-[900px]:pt-16 max-[900px]:pb-8">
      <a
        href={changelogUrl}
        className="inline-flex w-max max-w-full items-center gap-2.5 rounded-[5px] border border-border bg-card py-1.5 pr-3 pl-1.5 text-[13px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <span className="grid size-[22px] shrink-0 place-items-center rounded-[3px] bg-soft">
          <PixelGem className="h-[15px] w-2.5" />
        </span>
        <b className="font-mono text-[10.5px] leading-none font-semibold tracking-[.14em] text-accent-text">
          {t('hero.eyebrow')}
        </b>
        <span>{t('hero.release')}</span>
        <span aria-hidden="true">→</span>
      </a>

      <h1 className="text-[clamp(44px,7.6vw,96px)] leading-[.98] font-medium tracking-[-.045em]">
        {t('hero.titleA')}
        <PixelGem className="mx-[.08em] inline-block h-[.78em] w-[.54em] align-[-.04em]" />
        <em className="block text-accent-text not-italic">{t('hero.titleB')}</em>
      </h1>

      <div className="flex flex-wrap items-end justify-between gap-8">
        <p className="max-w-[33em] text-lg leading-[1.65] text-muted-foreground">{t('hero.lead')}</p>
        <div className="grid gap-3">
          <div className="flex flex-wrap gap-2.5">
            <a
              href="#build"
              className={`${button} border-primary bg-primary text-primary-foreground hover:brightness-110`}
            >
              {t('hero.cta')}
            </a>
            <a href={githubUrl} className={`${button} border-border bg-card text-foreground hover:border-foreground`}>
              {t('hero.github')}
            </a>
          </div>
          <div className="mt-1 flex items-center gap-3.5 font-mono text-[13px] leading-none text-muted-foreground">
            <span aria-hidden="true">$</span>
            <code className="text-foreground">{INSTALL_COMMAND}</code>
            <button
              type="button"
              onClick={copy}
              aria-live="polite"
              className="cursor-pointer rounded-[5px] border border-border bg-card px-2 py-1.5 text-[11px] leading-none font-medium tracking-[.08em] uppercase hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {copied ? t('hero.copied') : t('hero.copy')}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
