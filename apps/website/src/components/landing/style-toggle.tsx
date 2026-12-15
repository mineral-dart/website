import { useState, type ReactNode } from 'react'
import { ToggleGroup, ToggleGroupItem } from '@explainer/ui'
import { useLocale } from '../../lib/landing/use-locale'
import { useTranslations } from '../../i18n/utils'

type Style = 'functional' | 'class'

const ROWS = ['guild', 'slash', 'cache'] as const

function Slot({ html, className }: { html: ReactNode; className?: string }) {
  return <div className={className}>{html}</div>
}

export function CompareIntro() {
  const t = useTranslations(useLocale())

  return (
    <div className="flex max-w-[44em] flex-col gap-4">
      <span className="font-mono text-[11px] leading-none font-medium tracking-[.14em] text-accent-text uppercase">
        {t('compare.eyebrow')}
      </span>
      <h2 className="text-[clamp(32px,4.4vw,52px)] leading-[1.04] font-medium tracking-[-.035em]">
        {t('compare.heading')}
      </h2>
      <p className="text-muted-foreground">{t('compare.lead')}</p>
    </div>
  )
}

function Header({ children, chip, mineral }: { children: ReactNode; chip?: string; mineral?: ReactNode }) {
  return (
    <div className="flex h-14 items-center justify-between gap-2.5 border-b border-border px-5">
      <b className={mineral ? 'font-semibold text-accent-text' : 'font-semibold'}>{children}</b>
      {chip && (
        <span className="rounded-[3px] border border-border px-[7px] py-[5px] font-mono text-[10.5px] leading-none font-medium tracking-[.08em] text-muted-foreground uppercase">
          {chip}
        </span>
      )}
      {mineral}
    </div>
  )
}

function Rows({ column }: { column: 'js' | 'mineral' | 'nyxx' }) {
  const t = useTranslations(useLocale())
  const mineral = column === 'mineral'

  return (
    <dl className="m-0 border-t border-border">
      {ROWS.map((row) => (
        <div
          key={row}
          className="grid min-h-[62px] grid-cols-[8.5em_minmax(0,1fr)] items-center gap-2.5 border-b border-border px-5 py-2.5 text-[13.5px] leading-normal last:border-b-0"
        >
          <dt className="font-mono text-[11px] leading-[1.6] tracking-[.08em] text-muted-foreground uppercase">
            {t(`compare.row.${row}`)}
          </dt>
          <dd className={mineral ? 'm-0 flex gap-2 font-medium text-foreground' : 'm-0 text-muted-foreground'}>
            {mineral && <span className="font-semibold text-ok">✓</span>}
            <span>{t(`compare.${column}.${row}`)}</span>
          </dd>
        </div>
      ))}
    </dl>
  )
}

interface Props {
  js?: ReactNode
  mineralFunctional?: ReactNode
  mineralClass?: ReactNode
  nyxx?: ReactNode
}

const COLUMN = 'flex min-w-0 flex-col border-b border-border min-[901px]:border-b-0 min-[901px]:border-r'

export function CompareGrid({ js, mineralFunctional, mineralClass, nyxx }: Props) {
  const t = useTranslations(useLocale())
  const [style, setStyle] = useState<Style>('functional')

  return (
    <>
    <div className="grid border-b border-border grid-cols-1 min-[901px]:grid-cols-3">
      <div className={`${COLUMN} min-[901px]:border-r-transparent`}>
        <Header chip="JavaScript">Discord.js</Header>
        <Slot html={js} className="flex flex-1 flex-col [&>div]:flex-1" />
        <Rows column="js" />
      </div>
      <div
        className={`${COLUMN} relative bg-primary/[.04] min-[901px]:border-r-transparent after:pointer-events-none after:absolute after:inset-[-1px] after:z-[2] after:border-2 after:border-primary after:content-['']`}
      >
        <Header
          mineral={
            <ToggleGroup
              type="single"
              value={style}
              onValueChange={(value) => value && setStyle(value as Style)}
              aria-label={t('compare.styleLabel')}
            >
              <ToggleGroupItem value="functional">{t('compare.mode.functional')}</ToggleGroupItem>
              <ToggleGroupItem value="class">{t('compare.mode.class')}</ToggleGroupItem>
            </ToggleGroup>
          }
        >
          Mineral
        </Header>
        <div className="grid flex-1 grid-cols-1">
          <Slot
            html={mineralFunctional}
            className={`flex [grid-area:1/1] flex-col [&>div]:flex-1 ${style === 'functional' ? '' : 'invisible'}`}
          />
          <Slot
            html={mineralClass}
            className={`flex [grid-area:1/1] flex-col [&>div]:flex-1 ${style === 'class' ? '' : 'invisible'}`}
          />
        </div>
        <Rows column="mineral" />
      </div>
      <div className="flex min-w-0 flex-col">
        <Header chip="Dart">Nyxx</Header>
        <Slot html={nyxx} className="flex flex-1 flex-col [&>div]:flex-1" />
        <Rows column="nyxx" />
      </div>
    </div>
    <p className="border-b border-border px-5 py-3 text-xs text-muted-foreground min-[901px]:px-12">{t('compare.note')}</p>
    </>
  )
}
