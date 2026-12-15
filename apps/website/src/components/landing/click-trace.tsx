import { useEffect, useState, type ReactNode } from 'react'
import { useLocale } from '../../lib/landing/use-locale'
import { useReducedMotion } from '../../lib/landing/use-reduced-motion'
import { useTranslations } from '../../i18n/utils'

type Key = Parameters<ReturnType<typeof useTranslations>>[0]

interface Step {
  name: string
  detail: string | Key
  translated: boolean
  you?: boolean
}

const STEPS: Step[] = [
  { name: 'INTERACTION_CREATE', detail: 'trace.step.gateway', translated: true },
  { name: 'decode', detail: 'trace.step.decode', translated: true },
  { name: 'resolve', detail: 'trace.step.resolve', translated: true },
  { name: 'route', detail: 'open_feedback → FeedbackButton', translated: false },
  { name: 'FeedbackButton.handle', detail: 'trace.step.handler', translated: true, you: true },
  { name: 'reply', detail: 'trace.step.reply', translated: true },
]

const ROW_GRID = 'grid grid-cols-[minmax(0,1fr)_1.5em] items-center gap-3.5 min-[901px]:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)_1.5em]'
const LABEL = 'font-mono text-[11px] leading-none font-medium tracking-[.14em] uppercase text-muted-foreground'

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

export function ClickTraceIntro() {
  const t = useTranslations(useLocale())

  return (
    <div className="flex max-w-[44em] flex-col gap-4">
      <span className="font-mono text-[11px] leading-none font-medium tracking-[.14em] text-accent-text uppercase">
        {t('trace.eyebrow')}
      </span>
      <h2 className="text-[clamp(32px,4.4vw,52px)] leading-[1.04] font-medium tracking-[-.035em]">
        {t('trace.heading')}
      </h2>
      <p className="text-muted-foreground">{t('trace.lead')}</p>
    </div>
  )
}

interface Progress {
  /** -1: nothing lit yet, 0..n-1: that row is being lit, n: all done. */
  step: number
  pressed: boolean
}

export function ClickTrace({ children }: { children: ReactNode }) {
  const t = useTranslations(useLocale())
  const reduced = useReducedMotion()
  const [progress, setProgress] = useState<Progress>({ step: STEPS.length, pressed: false })

  useEffect(() => {
    if (reduced) {
      setProgress({ step: STEPS.length, pressed: false })
      return
    }
    let cancelled = false
    const set = async (next: Progress, ms: number) => {
      if (cancelled) return
      setProgress(next)
      await wait(ms)
    }
    const loop = async () => {
      while (!cancelled) {
        await set({ step: STEPS.length, pressed: false }, 2600)
        await set({ step: -1, pressed: false }, 700)
        await set({ step: -1, pressed: true }, 160)
        await set({ step: -1, pressed: false }, 200)
        for (let k = 0; k < STEPS.length; k++) await set({ step: k, pressed: false }, STEPS[k].you ? 900 : 450)
      }
    }
    loop()
    return () => {
      cancelled = true
    }
  }, [reduced])

  const { step, pressed } = progress
  const replyShown = step >= STEPS.length

  return (
    <div className="grid border-b border-border grid-cols-1 min-[901px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
      <div aria-hidden="true" className="grid min-w-0 content-start gap-1 border-b border-border px-5 pt-[22px] pb-[22px] min-[901px]:border-r min-[901px]:border-b-0 min-[901px]:px-7 min-[901px]:pt-7 min-[901px]:pb-[22px]">
        <div className={`${ROW_GRID} mb-1.5 border-b border-border pb-2.5`}>
          <span className={LABEL}>{t('trace.table.step')}</span>
          <span className={`${LABEL} hidden min-[901px]:block`}>{t('trace.table.what')}</span>
          <span />
        </div>
        {STEPS.map((s, i) => {
          const waiting = i > step
          const lit = i === step
          return (
            <div
              key={s.name}
              className={`${ROW_GRID} -mx-2.5 rounded-[4px] border-b border-border px-2.5 py-[11px] font-mono text-[12.5px] leading-[1.3] transition-[opacity,background-color] duration-250 ${
                s.you
                  ? lit
                    ? 'bg-primary/[.14]'
                    : 'bg-primary/[.07]'
                  : lit
                    ? 'bg-soft'
                    : ''
              } ${waiting ? 'opacity-35' : ''}`}
            >
              <span
                className={`flex min-w-0 items-center gap-2.5 overflow-hidden text-ellipsis whitespace-nowrap ${s.you ? 'font-semibold text-accent-text' : ''}`}
              >
                <b
                  className={`w-[6.6em] flex-none rounded-[3px] border px-[5px] py-1 text-center text-[9.5px] leading-none font-semibold tracking-[.1em] uppercase ${
                    s.you
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border text-muted-foreground'
                  }`}
                >
                  {s.you ? t('trace.actor.you') : t('trace.actor.mineral')}
                </b>
                {s.name}
              </span>
              <span
                className={`hidden min-w-0 truncate min-[901px]:block ${s.you ? 'text-accent-text' : 'text-muted-foreground'}`}
              >
                {s.translated ? t(s.detail as Key) : s.detail}
              </span>
              <span
                className={`text-right text-ok transition-opacity duration-200 ${waiting || lit ? 'opacity-0' : ''}`}
                aria-hidden="true"
              >
                ✓
              </span>
            </div>
          )
        })}
        <p className="mt-3 font-mono text-xs leading-[1.4] text-muted-foreground">{t('trace.footnote')}</p>
      </div>
      <div className="grid min-w-0 grid-rows-[auto_1fr] bg-soft">
        <div aria-hidden="true" className="border-b border-border bg-card p-[22px] text-[14.5px] leading-[1.45]">
          <div className="flex gap-3">
            <div className="grid size-9 flex-none place-items-center rounded-full border border-border bg-card">
              <img src="/logo.svg" alt="" className="h-5 w-[18px]" />
            </div>
            <div>
              <div className="mb-0.5 font-semibold">
                Mineral Bot
                <span className="ml-1.5 rounded-[3px] bg-[#5865F2] px-[5px] py-[3px] align-[2px] text-[9.5px] leading-none font-semibold text-white">
                  APP
                </span>
              </div>
              <div>How was your experience today?</div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                <span
                  className={`rounded-[4px] bg-[#5865F2] px-3.5 py-[7px] text-[13.5px] font-medium text-white transition-[transform,filter] duration-[120ms] ${
                    pressed ? 'scale-[.94] brightness-[.85]' : ''
                  }`}
                >
                  Give feedback
                </span>
                <span className="rounded-[4px] bg-border px-3.5 py-[7px] text-[13.5px] font-medium text-foreground">
                  Later
                </span>
              </div>
            </div>
          </div>
          <div
            className={`mt-3 ml-[50px] font-mono text-[13px] leading-[1.4] transition-opacity duration-300 ${replyShown ? '' : 'opacity-0'}`}
          >
            <span className="text-ok">↳</span> Thanks for your feedback!
          </div>
        </div>
        <div className="flex min-w-0 flex-col">
          <span className={`${LABEL} border-b border-border px-[22px] py-3.5`}>{t('trace.youWrite')}</span>
          {children}
        </div>
      </div>
    </div>
  )
}
