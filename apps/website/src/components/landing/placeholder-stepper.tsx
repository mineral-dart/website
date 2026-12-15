import { useEffect, useState, type ReactNode } from 'react'
import { useLocale } from '../../lib/landing/use-locale'
import { useReducedMotion } from '../../lib/landing/use-reduced-motion'
import { useTranslations } from '../../i18n/utils'
import { applyTemplate } from '../../lib/landing/template'

const STEP_COUNT = 3
const AUTOPLAY_MS = 2600

const CHANNEL_ID = '1180000000000000001'
const MEMBER_NAME = 'John Doe'
const TEMPLATE = 'Welcome {{ member.name }}! Read the rules in <#{{ env.RULES_CHANNEL_ID }}>.'

const fileHead =
  'flex items-center gap-1.5 border-t border-border border-b bg-card px-4 py-[9px] font-mono text-[11px] leading-none font-medium tracking-[.06em] text-muted-foreground'
const label = 'font-mono text-[11px] leading-none font-medium tracking-[.02em] text-muted-foreground'
const mark = 'rounded-[3px] bg-primary/15 px-[3px] text-accent-text'

function Marked({ text, values }: { text: string; values: string[] }) {
  const pattern = new RegExp(`(${values.map((v) => v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`)
  return (
    <>
      {text.split(pattern).map((part, i) =>
        values.includes(part) ? (
          <mark key={i} className={mark}>
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  )
}

function Stage({
  n,
  title,
  lit,
  current,
  children,
}: {
  n: string
  title: string
  lit: boolean
  current: boolean
  children: ReactNode
}) {
  return (
    <div
      className={`overflow-hidden rounded-md border bg-card transition-[opacity,border-color,box-shadow] duration-300 motion-reduce:transition-none ${lit ? 'border-primary opacity-100' : 'border-border opacity-35'} ${current ? 'shadow-[0_0_0_3px_color-mix(in_srgb,var(--color-primary)_15%,transparent)]' : ''}`}
    >
      <div className={`border-b border-border px-3 py-2 ${label}`}>
        <b className="mr-1.5 text-accent-text">{n}</b>
        {title}
      </div>
      {children}
    </div>
  )
}

const valueBox = 'p-3 font-mono text-[12.5px] leading-[1.8] [overflow-wrap:anywhere]'

interface Props {
  active: boolean
  stepEnv: ReactNode
  stepLoad: ReactNode
  stepUse: ReactNode
}

export function PlaceholderStepper({ active, stepEnv, stepLoad, stepUse }: Props) {
  const t = useTranslations(useLocale())
  const reduced = useReducedMotion()
  const [step, setStep] = useState(1)
  const [auto, setAuto] = useState(true)

  useEffect(() => {
    if (!auto || reduced || !active) return
    const timer = setInterval(() => setStep((s) => (s % STEP_COUNT) + 1), AUTOPLAY_MS)
    return () => clearInterval(timer)
  }, [auto, reduced, active])

  const go = (n: number) => {
    setAuto(false)
    setStep(Math.min(STEP_COUNT, Math.max(1, n)))
  }

  const lastLit = step === 3 ? 4 : step
  const isLit = (n: number) => n <= lastLit
  const isCurrent = (n: number) => n === step || (step === 3 && n === 4)

  const steps = [
    { n: 1, title: t('tooling.ph.store'), sub: '.env' },
    { n: 2, title: t('tooling.ph.load'), sub: 'BotEnv' },
    { n: 3, title: t('tooling.ph.use'), sub: 'OnMemberJoin' },
  ]

  const message = applyTemplate(TEMPLATE, { 'member.name': MEMBER_NAME, 'env.RULES_CHANNEL_ID': CHANNEL_ID })
  const files = [
    { n: 1, head: '.env', code: stepEnv },
    { n: 2, head: t('tooling.ph.loadFile'), code: stepLoad },
    { n: 3, head: t('tooling.ph.useFile'), code: stepUse },
  ]

  const arrow = <div className="-my-1.5 text-center leading-none text-muted-foreground">↓</div>

  return (
    <>
      <div
        role="group"
        aria-label={t('tooling.ph.stepsLabel')}
        className="col-span-full flex flex-wrap items-center gap-3 border-b border-border bg-card px-5 py-4 min-[901px]:px-6"
      >
        {steps.map(({ n, title, sub }, i) => (
          <div key={n} className="contents">
            {i > 0 && (
              <span className="h-0.5 min-w-6 flex-1 overflow-hidden rounded-sm bg-border">
                <span
                  className={`block h-full bg-primary transition-[width] duration-[350ms] motion-reduce:transition-none ${i < step ? 'w-full' : 'w-0'}`}
                />
              </span>
            )}
            <button
              type="button"
              onClick={() => go(n)}
              aria-current={step === n ? 'step' : undefined}
              className="group flex cursor-pointer items-center gap-2.5 p-1 text-left text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <i
                className={`grid size-[30px] place-items-center rounded-full border-[1.5px] font-mono text-[13px] leading-none font-semibold not-italic transition-all duration-[250ms] motion-reduce:transition-none ${
                  step === n
                    ? 'border-primary bg-primary text-primary-foreground'
                    : n < step
                      ? 'border-primary bg-primary/15 text-accent-text'
                      : 'border-border bg-card'
                }`}
              >
                {n}
              </i>
              <span className="flex flex-col gap-0.5">
                <b className={`text-sm leading-[1.1] font-semibold transition-colors ${n <= step ? 'text-foreground' : ''}`}>{title}</b>
                <em className="font-mono text-[11.5px] leading-none not-italic">{sub}</em>
              </span>
            </button>
          </div>
        ))}
        <div className="ml-2 flex gap-1.5">
          {[
            { label: t('tooling.ph.prev'), glyph: '←', to: step - 1, disabled: step === 1 },
            { label: t('tooling.ph.next'), glyph: '→', to: step + 1, disabled: step === STEP_COUNT },
          ].map(({ label: aria, glyph, to, disabled }) => (
            <button
              key={glyph}
              type="button"
              aria-label={aria}
              disabled={disabled}
              onClick={() => go(to)}
              className="size-8 cursor-pointer rounded-md border border-border bg-card text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default disabled:opacity-35"
            >
              {glyph}
            </button>
          ))}
        </div>
      </div>

      <div className="flex min-w-0 flex-col border-b border-border min-[901px]:border-r min-[901px]:border-b-0">
        <h3 className="px-6 pt-[26px] pb-2 text-[22px] font-semibold tracking-[-.02em]">{t('tooling.ph.title')}</h3>
        <p className="px-6 pb-[22px] text-[15px] text-muted-foreground">{t('tooling.ph.body')}</p>
        {files.map(({ n, head, code }) => (
          <div
            key={n}
            className={`${step === n ? 'flex animate-rise' : 'hidden'} flex-1 flex-col motion-reduce:animate-none`}
          >
            <div className={fileHead}>
              <b className="text-accent-text">{String(n).padStart(2, '0')}</b> {head}
            </div>
            {code}
          </div>
        ))}
      </div>

      <div className="flex min-w-0 flex-col gap-3.5 bg-soft p-[22px]">
        <Stage n="01" title={t('tooling.ph.valueInEnv')} lit={isLit(1)} current={isCurrent(1)}>
          <div className={valueBox}>
            <code className="text-muted-foreground">RULES_CHANNEL_ID</code> = <mark className={mark}>{CHANNEL_ID}</mark>
          </div>
        </Stage>
        {arrow}
        <Stage n="02" title={t('tooling.ph.availablePlaceholder')} lit={isLit(2)} current={isCurrent(2)}>
          <div className={valueBox}>
            <code className="text-muted-foreground">{'{{ env.RULES_CHANNEL_ID }}'}</code> →{' '}
            <mark className={mark}>{CHANNEL_ID}</mark>
            <br />
            <code className="text-muted-foreground">{'{{ env.TOKEN }}'}</code> →{' '}
            <span className="text-bad">{t('tooling.ph.neverExposed')}</span>
          </div>
        </Stage>
        {arrow}
        <Stage n="03" title={t('tooling.ph.applyInEvent')} lit={isLit(3)} current={isCurrent(3)}>
          <div className={valueBox}>
            <Marked text={message} values={[MEMBER_NAME, CHANNEL_ID]} />
          </div>
        </Stage>
        {arrow}
        <Stage n="04" title={t('tooling.ph.whatMembersSee')} lit={isLit(4)} current={isCurrent(4)}>
          <div className="flex gap-2.5 p-3 text-sm leading-[1.45]">
            <div className="grid size-[30px] flex-none place-items-center rounded-full border border-border bg-soft">
              <img src="/logo.svg" alt="" className="h-4 w-[14px]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-[13.5px] font-semibold">
                Mineral Bot
                <span className="rounded-[3px] bg-[#5865F2] px-[5px] py-[3px] text-[9.5px] leading-none font-semibold text-white">APP</span>
              </div>
              <div>
                Welcome {MEMBER_NAME}! Read the rules in{' '}
                <span className="rounded-[3px] bg-[#5865F2]/15 px-[3px] font-medium text-[#5865F2]"># rules</span>.
              </div>
            </div>
          </div>
        </Stage>
      </div>
    </>
  )
}
