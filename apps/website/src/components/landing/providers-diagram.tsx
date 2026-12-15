import { useEffect, useState } from 'react'
import { useLocale } from '../../lib/landing/use-locale'
import { useReducedMotion } from '../../lib/landing/use-reduced-motion'
import { useTranslations } from '../../i18n/utils'

type Feature = 'w' | 'p' | 'f'

const FEATURES: Feature[] = ['w', 'p', 'f']

const FILL: Record<Feature, string> = {
  w: 'fill-feat-welcome',
  p: 'fill-feat-poll',
  f: 'fill-feat-feedback',
}

const STROKE: Record<Feature, string> = {
  w: 'stroke-feat-welcome',
  p: 'stroke-feat-poll',
  f: 'stroke-feat-feedback',
}

const MIXED: [Feature, string][] = [
  ['w', 'Ready'],
  ['p', 'PollCommand'],
  ['w', 'MemberJoin'],
  ['f', 'FeedbackButton'],
  ['p', 'VoteYesButton'],
  ['f', 'FeedbackModal'],
  ['p', 'VoteNoButton'],
  ['f', 'FeedbackCommand'],
  ['p', 'PollResultsButton'],
]

const PROVIDERS: { feature: Feature; name: string; classes: string[]; x: number }[] = [
  { feature: 'w', name: 'Welcome', x: 620, classes: ['Ready', 'MemberJoin'] },
  { feature: 'p', name: 'Poll', x: 778, classes: ['PollCommand', 'VoteYesButton', 'VoteNoButton', 'PollResultsButton'] },
  { feature: 'f', name: 'Feedback', x: 936, classes: ['FeedbackCommand', 'FeedbackButton', 'FeedbackModal'] },
]

const FOCUS_INTERVAL = 2200

function useFocus(): Feature | null {
  const reduced = useReducedMotion()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (reduced) return
    const timer = setInterval(() => setIndex((i) => (i + 1) % FEATURES.length), FOCUS_INTERVAL)
    return () => clearInterval(timer)
  }, [reduced])

  return reduced ? null : FEATURES[index]
}

const fade = 'transition-opacity duration-300 motion-reduce:transition-none'
const codeText = 'fill-foreground font-mono text-[13px]'

export function ProvidersDiagram() {
  const t = useTranslations(useLocale())
  const focus = useFocus()
  const dim = (feature: Feature) => (focus && focus !== feature ? 'opacity-[.28]' : 'opacity-100')
  const boxStroke = (feature: Feature) => (focus === feature ? `${STROKE[feature]} stroke-2` : 'stroke-border')
  const linkStroke = (feature: Feature) => (focus === feature ? STROKE[feature] : 'stroke-current')

  return (
    <figure className="m-0 overflow-x-auto px-5 py-8 min-[901px]:px-12">
      <svg
        viewBox="0 0 1120 470"
        role="img"
        aria-label={t('providers.diagramLabel')}
        className="h-auto w-full min-w-[760px] text-muted-foreground"
      >
        <defs>
          <marker id="providers-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0L10 5L0 10z" fill="currentColor" />
          </marker>
        </defs>

        <text x="40" y="34" className="fill-muted-foreground font-mono text-[11px] tracking-[.14em]">
          {t('providers.without')}
        </text>
        <text x="620" y="34" className="fill-muted-foreground font-mono text-[11px] tracking-[.14em]">
          {t('providers.with')}
        </text>

        <g className="stroke-border">
          <rect x="40" y="52" width="440" height="396" rx="8" className="fill-card" />
          <line x1="40" y1="92" x2="480" y2="92" />
        </g>
        <text x="58" y="78" className="fill-muted-foreground font-mono text-xs">
          main.dart
        </text>
        {MIXED.map(([feature, name], i) => (
          <g key={name} className={`${fade} ${dim(feature)}`}>
            <rect x="58" y={109 + i * 35} width="4" height="22" rx="2" className={FILL[feature]} />
            <text x="74" y={124 + i * 35} className={codeText}>
              client.register(<tspan className="font-semibold">{name}</tspan>.new);
            </text>
          </g>
        ))}

        <path d="M505 250 L595 250" className="fill-none stroke-current stroke-[1.5]" markerEnd="url(#providers-arrow)" />
        <text x="550" y="236" textAnchor="middle" className="fill-muted-foreground font-mono text-[11px]">
          {t('providers.groupBy1')}
        </text>
        <text x="550" y="274" textAnchor="middle" className="fill-muted-foreground font-mono text-[11px]">
          {t('providers.groupBy2')}
        </text>

        <g className="stroke-border">
          <rect x="620" y="52" width="460" height="150" rx="8" className="fill-card" />
          <line x1="620" y1="92" x2="1080" y2="92" />
        </g>
        <text x="638" y="78" className="fill-muted-foreground font-mono text-xs">
          main.dart
        </text>
        {PROVIDERS.map(({ feature, name }, i) => (
          <g key={name} className={`${fade} ${dim(feature)}`}>
            <rect x="638" y={109 + i * 30} width="4" height="22" rx="2" className={FILL[feature]} />
            <text x="654" y={124 + i * 30} className={codeText}>
              .registerProvider(<tspan className="font-semibold">{name}Provider</tspan>.new)
            </text>
          </g>
        ))}

        {PROVIDERS.map(({ feature, name, x, classes }) => (
          <g key={name}>
            <g className={`${fade} ${dim(feature)}`}>
              <rect x={x} y="250" width="144" height="198" rx="8" className={`fill-card ${boxStroke(feature)}`} />
              <rect x={x} y="250" width="144" height="4" rx="2" className={FILL[feature]} />
              <text x={x + 12} y="278" className="fill-foreground font-sans text-sm font-semibold">
                {name}
              </text>
              <text x={x + 12} y="294" className="fill-muted-foreground font-mono text-[11px]">
                Provider
              </text>
              {classes.map((cls, i) => (
                <text key={cls} x={x + 12} y={326 + i * 28} className="fill-foreground font-mono text-xs">
                  {cls}
                </text>
              ))}
            </g>
            <path
              d={`M${x + 72} 202 L${x + 72} 248`}
              className={`fill-none stroke-[1.4] ${fade} ${dim(feature)} ${linkStroke(feature)}`}
              markerEnd="url(#providers-arrow)"
            />
          </g>
        ))}
      </svg>
    </figure>
  )
}

export function ProvidersBenefits() {
  const t = useTranslations(useLocale())
  const cells = [
    ['providers.q1', 'providers.a1'],
    ['providers.q2', 'providers.a2'],
    ['providers.q3', 'providers.a3'],
  ] as const

  return (
    <div className="grid border-t border-border grid-cols-1 min-[901px]:grid-cols-3">
      {cells.map(([question, answer]) => (
        <div
          key={question}
          className="grid content-start gap-1.5 border-b border-border px-6 py-[22px] last:border-b-0 min-[901px]:border-r min-[901px]:border-b-0 min-[901px]:last:border-r-0"
        >
          <span className="font-mono text-[11px] leading-none font-medium tracking-[.14em] text-accent-text uppercase">
            {t(question)}
          </span>
          <p className="text-[14.5px] text-muted-foreground">{t(answer)}</p>
        </div>
      ))}
    </div>
  )
}

export function ProvidersIntro() {
  const t = useTranslations(useLocale())

  return (
    <div className="flex max-w-[44em] flex-col gap-4">
      <span className="font-mono text-[11px] leading-none font-medium tracking-[.14em] text-accent-text uppercase">
        {t('providers.eyebrow')}
      </span>
      <h2 className="text-[clamp(32px,4.4vw,52px)] leading-[1.04] font-medium tracking-[-.035em]">
        {t('providers.heading')}
      </h2>
      <p className="text-muted-foreground">{t('providers.lead')}</p>
    </div>
  )
}
