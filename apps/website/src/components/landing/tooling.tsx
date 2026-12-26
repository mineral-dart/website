import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger, ToggleGroup, ToggleGroupItem } from '@explainer/ui'
import { useLocale } from '../../lib/landing/use-locale'
import { usePanelHeight } from '../../lib/landing/use-panel-height'
import { useTranslations } from '../../i18n/utils'
import { filterLogs, type LogLevel, type LogLine } from '../../lib/landing/log-filter'
import { PlaceholderStepper } from './placeholder-stepper'

type Tool = 'hmr' | 'env' | 'logger' | 'state' | 'placeholders'
type DartEnv = 'development' | 'production'
type Level = Exclude<LogLevel, 'fatal'>
type Vote = 'yes' | 'no' | 'res'

const LOG_LEVELS: Level[] = ['trace', 'info', 'warn', 'error']

const LOG_LINES: LogLine[] = [
  { level: 'info', time: '11:41:27', source: 'mineral', message: 'Core version: 5.3.0' },
  { level: 'trace', time: '11:41:27', source: 'mineral', message: 'shard 0 connecting' },
  { level: 'info', time: '11:41:29', source: 'mineral', message: 'Mineral Bot is ready!' },
  { level: 'trace', time: '11:41:58', source: 'mineral', message: 'command /poll received' },
  {
    level: 'warn',
    time: '11:42:04',
    source: 'http',
    message: 'Rate limit reached on PUT /applications/{id}/commands. Retrying in 5358ms',
  },
  { level: 'error', time: '11:42:10', source: 'mineral', message: 'Command "poll" failed: Exception: no votes yet' },
]

const LEVEL_COLOR: Record<LogLevel, string> = {
  trace: 'text-term-muted',
  info: 'text-term-blue',
  warn: 'text-term-yellow',
  error: 'text-term-red',
  fatal: 'text-term-red',
}

const ENV_FILES: Record<DartEnv, { file: string; body: string }> = {
  development: {
    file: '.env',
    body: 'TOKEN=••••••••dev\nLOG_LEVEL=trace\nSUPPORT_CHANNEL_ID=1180000000000000001',
  },
  production: {
    file: '.env.production',
    body: 'TOKEN=••••••••prod\nLOG_LEVEL=warn\nSUPPORT_CHANNEL_ID=1180000000000000002',
  },
}

const HANDLERS: [Vote, string][] = [
  ['yes', 'VoteYesButton'],
  ['no', 'VoteNoButton'],
  ['res', 'PollResultsButton'],
]

const fileHead =
  'border-y border-border bg-card px-4 py-[9px] font-mono text-[11px] leading-none font-medium tracking-[.06em] text-muted-foreground'
const controlLabel = 'font-mono text-[11px] leading-none font-medium tracking-[.14em] text-muted-foreground uppercase'
const terminal =
  'grid min-w-0 overflow-x-auto rounded-md border border-term-muted/30 bg-term px-4 py-3.5 font-mono text-xs leading-[1.75] text-term-foreground [&>div]:whitespace-nowrap'

function Text({ title, body, children }: { title: string; body: string; children?: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col border-b border-border min-[901px]:border-r min-[901px]:border-b-0">
      <h3 className="px-6 pt-[26px] pb-2 text-[22px] font-semibold tracking-[-.02em]">{title}</h3>
      <p className="px-6 pb-[22px] text-[15px] text-muted-foreground">{body}</p>
      <div className="flex flex-1 flex-col">{children}</div>
    </div>
  )
}

function Visual({ children }: { children: ReactNode }) {
  return <div className="flex min-w-0 flex-col gap-3.5 bg-soft p-[22px]">{children}</div>
}

function HmrPanel({ code }: { code: ReactNode }) {
  const t = useTranslations(useLocale())

  return (
    <>
      <Text title={t('tooling.hmr.title')} body={t('tooling.hmr.body')}>
        <div className={fileHead}>pubspec.yaml</div>
        {code}
      </Text>
      <Visual>
        <div className={terminal}>
          <div><span className="text-term-muted">$</span> hmr</div>
          <div>
            <b className="font-semibold text-term-yellow">HMR</b> <span className="text-term-muted">v2.1.0 ready in</span> 1700 ms
          </div>
          <div>
            <span className="text-term-yellow">→</span> Entrypoint: <span className="text-term-green">bin/main.dart</span>
          </div>
          <div className="h-2" />
          <div>
            <span className="text-term-muted">11:42:00</span> <span className="text-term-yellow">[hmr]</span>{' '}
            <span className="text-term-green">hot restart</span> bin/main.dart <span className="text-term-muted">(x3)</span>
          </div>
          <div>Hello 🔥</div>
          <div>
            <span className="text-term-muted">11:42:02</span> <span className="text-term-blue">[mineral] info</span>: Core version: 5.3.0
          </div>
        </div>
      </Visual>
    </>
  )
}

function EnvPanel({ code }: { code: ReactNode }) {
  const t = useTranslations(useLocale())
  const [env, setEnv] = useState<DartEnv>('development')

  return (
    <>
      <Text title={t('tooling.env.title')} body={t('tooling.env.body')}>
        <div className={fileHead}>bin/bot_env.dart</div>
        {code}
      </Text>
      <Visual>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className={controlLabel}>DART_ENV</span>
          <ToggleGroup
            type="single"
            value={env}
            onValueChange={(value) => value && setEnv(value as DartEnv)}
            aria-label="DART_ENV"
            className="bg-card"
          >
            <ToggleGroupItem value="development" className="font-mono">development</ToggleGroupItem>
            <ToggleGroupItem value="production" className="font-mono">production</ToggleGroupItem>
          </ToggleGroup>
        </div>
        {(Object.keys(ENV_FILES) as DartEnv[]).map((key) => {
          const on = key === env
          return (
            <div
              key={key}
              className={`overflow-hidden rounded-md border bg-card transition-[opacity,border-color] duration-[250ms] motion-reduce:transition-none ${on ? 'border-primary opacity-100' : 'border-border opacity-40'}`}
            >
              <div className="flex justify-between border-b border-border px-3 py-2 font-mono text-xs leading-none font-medium">
                <span>{ENV_FILES[key].file}</span>
                <em className={`text-ok not-italic ${on ? 'opacity-100' : 'opacity-0'}`}>{t('tooling.env.loaded')}</em>
              </div>
              <pre className="m-0 overflow-x-auto px-3 py-2.5 font-mono text-[13px] leading-[1.7]">{ENV_FILES[key].body}</pre>
            </div>
          )
        })}
        <p className="text-[13.5px] text-muted-foreground">{t('tooling.env.note')}</p>
      </Visual>
    </>
  )
}

function LoggerPanel({ code }: { code: ReactNode }) {
  const t = useTranslations(useLocale())
  const [level, setLevel] = useState<Level>('trace')
  const lines = filterLogs(LOG_LINES, level)

  return (
    <>
      <Text title={t('tooling.logger.title')} body={t('tooling.logger.body')}>
        <div className={fileHead}>lib/welcome/ready.dart</div>
        {code}
      </Text>
      <Visual>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className={controlLabel}>LOG_LEVEL</span>
          <ToggleGroup
            type="single"
            value={level}
            onValueChange={(value) => value && setLevel(value as Level)}
            aria-label="LOG_LEVEL"
            className="bg-card"
          >
            {LOG_LEVELS.map((l) => (
              <ToggleGroupItem key={l} value={l} className="font-mono">
                {l}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
        <div className={terminal}>
          {lines.map((line) => (
            <div key={line.time + line.message}>
              <span className="text-term-muted">{line.time}</span>{' '}
              <span className={LEVEL_COLOR[line.level]}>
                [{line.source}] {line.level}
              </span>
              : {line.message}
            </div>
          ))}
        </div>
      </Visual>
    </>
  )
}

function StatePanel({ code }: { code: ReactNode }) {
  const t = useTranslations(useLocale())
  const [counts, setCounts] = useState({ yes: 3, no: 1 })
  const [handler, setHandler] = useState<Vote>()
  const [report, setReport] = useState(false)
  const [flash, setFlash] = useState(false)
  const flashTimer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(flashTimer.current), [])

  const click = (vote: Vote) => {
    setHandler(vote)
    if (vote === 'res') {
      setReport(true)
      return
    }
    setReport(false)
    setCounts((c) => ({ ...c, [vote]: c[vote] + 1 }))
    setFlash(true)
    clearTimeout(flashTimer.current)
    flashTimer.current = setTimeout(() => setFlash(false), 350)
  }

  return (
    <>
      <Text title={t('tooling.state.title')} body={t('tooling.state.body')}>
        <div className={fileHead}>lib/poll/vote_counter.dart</div>
        {code}
      </Text>
      <Visual>
        <div className="rounded-md border border-border bg-card px-4 py-3.5 text-sm">
          <div className="mb-0.5 flex items-center gap-1.5 font-semibold">
            Mineral Bot
            <span className="rounded-[3px] bg-[#5865F2] px-[5px] py-[3px] text-[9.5px] leading-none font-semibold text-white">APP</span>
          </div>
          <div>Ship v5.2 on Friday?</div>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {(
              [
                ['yes', 'Yes'],
                ['no', 'No'],
                ['res', 'Results'],
              ] as const
            ).map(([vote, text]) => (
              <button
                key={vote}
                type="button"
                onClick={() => click(vote)}
                className={`cursor-pointer rounded-[4px] px-4 py-[9px] text-[13.5px] leading-none font-medium transition-transform active:scale-95 motion-reduce:transition-none ${vote === 'res' ? 'bg-border text-foreground' : 'bg-[#5865F2] text-white'}`}
              >
                {text}
              </button>
            ))}
          </div>
          {report && (
            <div className="mt-2.5 rounded-[4px] border-l-2 border-primary bg-soft px-3 py-2 text-[13.5px]">
              📊 Results — Yes: {counts.yes} / No: {counts.no}
            </div>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {HANDLERS.map(([vote, name]) => (
            <div
              key={vote}
              className={`rounded-[4px] border px-2.5 py-2 font-mono text-xs leading-none transition-all duration-[250ms] motion-reduce:transition-none ${handler === vote ? 'border-primary bg-primary/10 text-accent-text' : 'border-border bg-card text-muted-foreground'}`}
            >
              {name}
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between gap-3 rounded-md border border-border bg-card px-3.5 py-3">
          <span className={controlLabel}>VoteCounter.state</span>
          <code
            className={`font-mono text-[13px] font-semibold text-accent-text transition-colors duration-300 motion-reduce:transition-none ${flash ? 'bg-primary/20' : ''}`}
          >
            {`{yes: ${counts.yes}, no: ${counts.no}}`}
          </code>
        </div>
        <p className="text-[13.5px] text-muted-foreground">{t('tooling.state.note')}</p>
      </Visual>
    </>
  )
}

interface Props {
  hmrCode?: ReactNode
  envCode?: ReactNode
  loggerCode?: ReactNode
  stateCode?: ReactNode
  stepEnv?: ReactNode
  stepLoad?: ReactNode
  stepUse?: ReactNode
}

const PANEL = 'grid min-w-0 self-start grid-cols-1 min-[901px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]'

export function Tooling({ hmrCode, envCode, loggerCode, stateCode, stepEnv, stepLoad, stepUse }: Props) {
  const t = useTranslations(useLocale())
  const [tool, setTool] = useState<Tool>('logger')
  const { height, animated, panelRef } = usePanelHeight(tool)

  const tabs: [Tool, string][] = [
    ['hmr', t('tooling.tab.hmr')],
    ['env', t('tooling.tab.env')],
    ['logger', t('tooling.tab.logger')],
    ['state', t('tooling.tab.globalStates')],
    ['placeholders', t('tooling.tab.placeholders')],
  ]

  return (
    <Tabs value={tool} onValueChange={(value) => setTool(value as Tool)} className="border-b border-border">
      <div className="border-b border-border px-5 py-3">
        <TabsList aria-label={t('tooling.toolLabel')} className="w-fit max-w-full overflow-x-auto">
          {tabs.map(([value, text]) => (
            <TabsTrigger key={value} value={value}>
              {text}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>
      <div
        className={`grid min-w-0 overflow-hidden ${animated ? 'transition-[height] duration-[250ms] ease-in-out motion-reduce:transition-none' : ''}`}
        style={{ height }}
      >
        <TabsContent forceMount value="hmr" ref={panelRef('hmr')} className={PANEL}>
          <HmrPanel code={hmrCode} />
        </TabsContent>
        <TabsContent forceMount value="env" ref={panelRef('env')} className={PANEL}>
          <EnvPanel code={envCode} />
        </TabsContent>
        <TabsContent forceMount value="logger" ref={panelRef('logger')} className={PANEL}>
          <LoggerPanel code={loggerCode} />
        </TabsContent>
        <TabsContent forceMount value="state" ref={panelRef('state')} className={PANEL}>
          <StatePanel code={stateCode} />
        </TabsContent>
        <TabsContent
          forceMount
          value="placeholders"
          ref={panelRef('placeholders')}
          className={`${PANEL} min-[901px]:grid-rows-[auto_1fr]`}
        >
          <PlaceholderStepper active={tool === 'placeholders'} stepEnv={stepEnv} stepLoad={stepLoad} stepUse={stepUse} />
        </TabsContent>
      </div>
    </Tabs>
  )
}

export function ToolingIntro() {
  const t = useTranslations(useLocale())

  return (
    <div className="flex max-w-[44em] flex-col gap-4">
      <span className="font-mono text-[11px] leading-none font-medium tracking-[.14em] text-accent-text uppercase">
        {t('tooling.eyebrow')}
      </span>
      <h2 className="text-[clamp(32px,4.4vw,52px)] leading-[1.04] font-medium tracking-[-.035em]">
        {t('tooling.heading')}
      </h2>
      <p className="text-muted-foreground">{t('tooling.lead')}</p>
    </div>
  )
}
