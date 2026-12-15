import { useEffect, useMemo, useState } from 'react'
import { useLocale } from '../../lib/landing/use-locale'
import { useReducedMotion } from '../../lib/landing/use-reduced-motion'
import { pickerFrames, type PickerFrame } from '../../lib/landing/picker-script'
import { useTranslations } from '../../i18n/utils'
import { FeatureCard } from './feature-card'

const ROWS = [
  { name: 'say', description: 'Repeat a message', option: 'message*' },
  { name: 'suggest', description: 'Open a suggestion', option: 'title*' },
  { name: 'soundboard', description: 'Play a sound', option: 'name' },
]

function Query({ query }: { query: string }) {
  const match = query.match(/^(\/say) (message:) (.*)$/)
  if (!match) return <>{query}</>
  return (
    <>
      {match[1]} <span className="text-muted-foreground">{match[2]}</span>{' '}
      <b className="font-medium text-accent-text">{match[3]}</b>
    </>
  )
}

export function CommandPicker() {
  const t = useTranslations(useLocale())
  const reduceMotion = useReducedMotion()
  const frames = useMemo(pickerFrames, [])
  const idle = useMemo(() => frames.find((frame) => frame.query === '/s' && frame.selected === 'say') as PickerFrame, [frames])
  const [frame, setFrame] = useState<PickerFrame>(idle)

  useEffect(() => {
    if (reduceMotion) {
      setFrame(idle)
      return
    }
    let index = 0
    let timer: ReturnType<typeof setTimeout>
    const step = () => {
      const next = frames[index]
      setFrame(next)
      index = (index + 1) % frames.length
      timer = setTimeout(step, next.delay)
    }
    step()
    return () => clearTimeout(timer)
  }, [reduceMotion, frames, idle])

  return (
    <FeatureCard
      decorative
      title={
        <>
          <b className="font-semibold text-foreground">{t('features.commands.title')}</b> {t('features.commands.body')}
        </>
      }
      mock={
        <div className="min-h-[132px] overflow-hidden rounded-[5px] border border-border bg-card">
          <div className="border-b border-border px-2.5 py-[9px] whitespace-pre text-muted-foreground">
            <Query query={frame.query} />
            <span className="animate-blink text-accent-text motion-reduce:animate-none">▍</span>
          </div>
          {ROWS.filter((row) => frame.visible.includes(row.name)).map((row) => (
            <div
              key={row.name}
              className={`grid grid-cols-[auto_1fr_auto] items-center gap-3 border-b border-border px-2 py-[5px] transition-colors duration-150 last:border-b-0 ${
                frame.selected === row.name ? 'bg-soft shadow-[inset_2px_0_0_var(--color-primary)]' : ''
              }`}
            >
              <span className="text-accent-text">/{row.name}</span>
              <span className="truncate text-muted-foreground">{row.description}</span>
              <span className="text-muted-foreground">{row.option}</span>
            </div>
          ))}
          {frame.reply && (
            <div className="grid animate-rise grid-cols-[auto_1fr_auto] items-center gap-3 px-2 py-[5px] motion-reduce:animate-none">
              <span className="text-ok">✓</span>
              <b className="font-semibold">Ship it on Friday.</b>
              <span className="text-muted-foreground">SayCommand</span>
            </div>
          )}
        </div>
      }
    />
  )
}
