import { useEffect, useMemo, useState } from 'react'
import { ToggleGroup, ToggleGroupItem } from '@explainer/ui'
import { useLocale } from '../../lib/landing/use-locale'
import { useReducedMotion } from '../../lib/landing/use-reduced-motion'
import { useTranslations } from '../../i18n/utils'
import { COMMAND_NAMES, SIM_LABELS, simFrames, type Frame, type SimLang } from '../../lib/landing/sim-script'

const AVATAR = 'grid size-8 flex-none place-items-center rounded-full text-[13px] font-semibold'

const MESSAGES = [
  { avatar: 'J', color: 'bg-[#D5F0E3] text-[#1F7A4D]', name: 'John Doe', time: '13:58', text: 'back from lunch, what did I miss?' },
  { avatar: 'L', color: 'bg-[#FBE7CF] text-[#9A5B12]', name: 'linus', time: '13:59', text: 'the new bot is live, try the slash commands' },
  { avatar: 'A', color: 'bg-[#E8D5F5] text-[#6A3A93]', name: 'ada_l', time: '14:01', text: "who's around for the raid tonight?" },
]

const RECEIVES = [
  { key: 'member', code: "options.require<Member>('member')", value: 'Member(John Doe)' },
  { key: 'tone', code: "options.require<String>('tone')", value: "'Hello'" },
  { key: 'loc', code: 'ctx.member', value: 'Member(ada_l)' },
] as const

function useFrame(lang: SimLang, reduced: boolean): Frame {
  const frames = useMemo(() => simFrames(lang), [lang])
  const [state, setState] = useState({ lang, index: 0 })

  useEffect(() => {
    if (reduced) return
    let timer: ReturnType<typeof setTimeout>
    const step = (i: number) => {
      setState({ lang, index: i })
      timer = setTimeout(() => step((i + 1) % frames.length), frames[i].hold)
    }
    step(0)
    return () => clearTimeout(timer)
  }, [lang, frames, reduced])

  if (reduced) return frames[frames.length - 1]
  return frames[state.lang === lang ? Math.min(state.index, frames.length - 1) : 0]
}

function Popup({ frame }: { frame: Frame }) {
  if (!frame.popup) return null
  const { head, items, selected } = frame.popup

  return (
    <div className="absolute right-3 bottom-[58px] left-3 animate-rise overflow-hidden rounded-md border border-border bg-card font-mono text-[12.5px] leading-[1.35] shadow-[0_8px_24px_rgb(0_0_0/.12)] motion-reduce:animate-none">
      <div className="border-b border-border px-3 py-[7px] text-[10px] leading-none font-semibold tracking-[.1em] text-muted-foreground uppercase">
        {head}
      </div>
      {items.map(([label, hint], i) => (
        <div
          key={label}
          className={`flex justify-between gap-3 px-3 py-2 ${i === selected ? 'bg-soft shadow-[inset_2px_0_0_var(--color-primary)]' : ''}`}
        >
          <b className="font-medium text-accent-text">{label}</b>
          <span className="truncate text-muted-foreground">{hint}</span>
        </div>
      ))}
    </div>
  )
}

function Input({ frame }: { frame: Frame }) {
  const { text, command, options } = frame.input

  return (
    <div className="mx-3 mb-3 min-h-10 overflow-hidden rounded-md bg-soft px-3 py-2.5 font-mono text-[13px] leading-[1.4] whitespace-nowrap">
      {command ? (
        <>
          <span className="text-accent-text">{command}</span>
          {options?.map((option) => (
            <span key={option.name} className="ml-1.5 inline-block rounded-[4px] border border-border bg-card px-1.5">
              <i className="text-muted-foreground not-italic">{option.name}</i>
              {option.value ? ` ${option.value}` : ''}
            </span>
          ))}
        </>
      ) : (
        text
      )}
      <span className="animate-blink text-accent-text motion-reduce:animate-none">▍</span>
    </div>
  )
}

function Reply({ frame, lang }: { frame: Frame; lang: SimLang }) {
  if (!frame.used) return null
  const { name } = COMMAND_NAMES[lang]

  return (
    <div className="flex animate-rise flex-col gap-[3px] motion-reduce:animate-none">
      <div className="relative flex h-[18px] items-center gap-[5px] overflow-hidden pl-[42px] text-[12.5px] whitespace-nowrap text-muted-foreground">
        <span className="absolute top-[9px] left-[15px] h-[9px] w-[22px] rounded-tl-md border-t-2 border-l-2 border-border" />
        <span className="size-4 flex-none rounded-full bg-[#E8D5F5] text-center text-[9px] leading-4 font-semibold text-[#6A3A93]">A</span>
        <b className="font-semibold text-foreground">ada_l</b>
        <span>{SIM_LABELS[lang].used}</span>
        <span className="font-medium text-accent-text">/{name}</span>
      </div>
      {frame.reply && (
        <div className="flex animate-rise gap-2.5 motion-reduce:animate-none">
          <div className={`${AVATAR} border border-border bg-soft`}>
            <img src="/logo.svg" alt="" className="h-5 w-[18px]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-[13.5px] font-semibold">
              Mineral Bot
              <span className="rounded-[3px] bg-[#5865F2] px-[5px] py-[3px] text-[9.5px] leading-none font-semibold text-white">APP</span>
              <span className="text-[11.5px] font-normal text-muted-foreground">14:02</span>
            </div>
            <div>Hello, John Doe!</div>
          </div>
        </div>
      )}
    </div>
  )
}

export function DiscordSim() {
  const t = useTranslations(useLocale())
  const reduced = useReducedMotion()
  const [lang, setLang] = useState<SimLang>('en')
  const frame = useFrame(lang, reduced)

  return (
    <div className="flex min-w-0 flex-col bg-soft">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-card px-5 py-3">
        <span className="font-mono text-[11px] leading-none font-medium tracking-[.14em] text-muted-foreground uppercase">
          {t('commands.clientLanguage')}
        </span>
        <ToggleGroup
          type="single"
          value={lang}
          onValueChange={(value) => value && setLang(value as SimLang)}
          aria-label={t('commands.clientLanguageLabel')}
        >
          <ToggleGroupItem value="en">English</ToggleGroupItem>
          <ToggleGroupItem value="fr">Français</ToggleGroupItem>
        </ToggleGroup>
      </div>
      <div className="relative mx-5 mt-[18px] flex min-h-[330px] flex-1 flex-col overflow-hidden rounded-md border border-border bg-card">
        <div className="border-b border-border px-3.5 py-2.5 text-sm font-semibold">
          <span className="mr-1 text-muted-foreground">#</span> general
        </div>
        <div aria-hidden="true" className="flex flex-1 flex-col justify-end gap-3 p-3.5 text-sm leading-[1.4]">
          {MESSAGES.map((m) => (
            <div key={m.name} className="flex gap-2.5">
              <div className={`${AVATAR} ${m.color}`}>{m.avatar}</div>
              <div>
                <div className="flex items-center gap-1.5 text-[13.5px] font-semibold">
                  {m.name} <span className="text-[11.5px] font-normal text-muted-foreground">{m.time}</span>
                </div>
                <div>{m.text}</div>
              </div>
            </div>
          ))}
          <Reply frame={frame} lang={lang} />
        </div>
        <Popup frame={frame} />
        <Input frame={frame} />
      </div>
      <div className="mx-5 mt-3.5 mb-5 grid grid-cols-1 gap-1.5 rounded-md border border-border bg-card px-3.5 py-3">
        <div className="font-mono text-[11px] leading-none font-medium tracking-[.14em] text-muted-foreground uppercase">
          {t('commands.receives')}
        </div>
        {RECEIVES.map((row) => (
          <div
            key={row.key}
            className={`flex justify-between gap-3 font-mono text-xs leading-normal transition-opacity duration-[250ms] motion-reduce:transition-none ${frame.recv[row.key] ? 'opacity-100' : 'opacity-35'}`}
          >
            <code className="min-w-0 truncate text-muted-foreground">{row.code}</code>
            <span className="whitespace-nowrap text-accent-text">{row.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
