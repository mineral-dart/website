import { useEffect, useRef, useState } from 'react'
import { useLocale } from '../../lib/landing/use-locale'
import { useReducedMotion } from '../../lib/landing/use-reduced-motion'
import { EVENT_POOL, type EventEntry, type EventTone } from '../../lib/landing/picker-script'
import { useTranslations } from '../../i18n/utils'
import { FeatureCard } from './feature-card'

const INTERVAL_MS = 1700
const VISIBLE_LINES = 3
const START_SECONDS = 9 * 3600 + 41 * 60 + 2

const TONES: Record<EventTone, string> = {
  ok: 'text-ok',
  accent: 'text-accent-text',
  warn: 'text-warn',
  bad: 'text-bad',
}

interface Line extends EventEntry {
  id: number
  at: string
}

const pad = (value: number) => String(value).padStart(2, '0')
const clock = (total: number) => `${pad(Math.floor(total / 3600) % 24)}:${pad(Math.floor(total / 60) % 60)}:${pad(total % 60)}`

const INITIAL: Line[] = [
  { ...EVENT_POOL[0], id: 0, at: clock(START_SECONDS) },
  { ...EVENT_POOL[1], id: 1, at: clock(START_SECONDS + 5) },
  { ...EVENT_POOL[2], id: 2, at: clock(START_SECONDS + 73) },
]

export function EventLog() {
  const t = useTranslations(useLocale())
  const reduceMotion = useReducedMotion()
  const [lines, setLines] = useState<Line[]>(INITIAL)
  const state = useRef({ next: 0, seconds: START_SECONDS + 73 })

  useEffect(() => {
    if (reduceMotion) {
      setLines(INITIAL)
      return
    }
    const timer = setInterval(() => {
      const current = state.current
      current.seconds += 1 + Math.floor(Math.random() * 8)
      const entry = EVENT_POOL[current.next % EVENT_POOL.length]
      const line: Line = { ...entry, id: INITIAL.length + current.next, at: clock(current.seconds) }
      current.next += 1
      setLines((previous) => [...previous, line].slice(-VISIBLE_LINES))
    }, INTERVAL_MS)
    return () => clearInterval(timer)
  }, [reduceMotion])

  return (
    <FeatureCard
      decorative
      title={
        <>
          <b className="font-semibold text-foreground">{t('features.events.title')}</b> {t('features.events.body')}
        </>
      }
      mock={
        <div className="min-h-[91px]">
          {lines.map((line) => (
            <div
              key={line.id}
              className="grid animate-rise grid-cols-[auto_6.4em_minmax(0,1fr)] items-center gap-3 border-b border-border py-[5px] whitespace-nowrap last:border-b-0 motion-reduce:animate-none"
            >
              <span className="text-muted-foreground">{line.at}</span>
              <span
                className={`rounded-[3px] border border-current px-1.5 py-1 text-center text-[10px] leading-none font-semibold tracking-[.1em] ${TONES[line.tone]}`}
              >
                {line.tag}
              </span>
              <span className="truncate">{line.name}</span>
            </div>
          ))}
        </div>
      }
    />
  )
}
