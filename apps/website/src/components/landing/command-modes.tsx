import { useState, type ReactNode } from 'react'
import { ToggleGroup, ToggleGroupItem } from '@explainer/ui'
import { useLocale } from '../../lib/landing/use-locale'
import { usePanelHeight } from '../../lib/landing/use-panel-height'
import { useTranslations } from '../../i18n/utils'

type Style = 'cl' | 'fn'
type Definition = 'code' | 'yaml'

const FILENAMES: Record<`${Style}-${Definition}`, string> = {
  'cl-code': 'greet_command.dart',
  'fn-code': 'main.dart',
  'cl-yaml': 'greet_command.dart + greet.yaml',
  'fn-yaml': 'main.dart + greet.yaml',
}

interface Props {
  clCode?: ReactNode
  fnCode?: ReactNode
  clYaml?: ReactNode
  fnYaml?: ReactNode
}

export function CommandModes({ clCode, fnCode, clYaml, fnYaml }: Props) {
  const t = useTranslations(useLocale())
  const [style, setStyle] = useState<Style>('cl')
  const [definition, setDefinition] = useState<Definition>('code')
  const active = `${style}-${definition}` as const
  const { height, animated, panelRef } = usePanelHeight(active)

  const views: [string, ReactNode][] = [
    ['cl-code', clCode],
    ['fn-code', fnCode],
    ['cl-yaml', clYaml],
    ['fn-yaml', fnYaml],
  ]

  return (
    <div className="flex min-w-0 flex-col border-b border-border bg-card min-[901px]:border-r min-[901px]:border-b-0">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-card px-5 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <ToggleGroup
            type="single"
            value={style}
            onValueChange={(value) => value && setStyle(value as Style)}
            aria-label={t('commands.styleLabel')}
          >
            <ToggleGroupItem value="cl">{t('commands.mode.class')}</ToggleGroupItem>
            <ToggleGroupItem value="fn">{t('commands.mode.functional')}</ToggleGroupItem>
          </ToggleGroup>
          <span className="text-xs text-muted-foreground">×</span>
          <ToggleGroup
            type="single"
            value={definition}
            onValueChange={(value) => value && setDefinition(value as Definition)}
            aria-label={t('commands.definitionLabel')}
          >
            <ToggleGroupItem value="code">{t('commands.definition.code')}</ToggleGroupItem>
            <ToggleGroupItem value="yaml">{t('commands.definition.yaml')}</ToggleGroupItem>
          </ToggleGroup>
        </div>
        <span className="font-mono text-xs text-muted-foreground">{FILENAMES[active]}</span>
      </div>
      <div
        className={`grid min-w-0 overflow-hidden ${animated ? 'transition-[height] duration-[250ms] ease-in-out motion-reduce:transition-none' : ''}`}
        style={{ height }}
      >
        {views.map(([key, content]) => (
          <div
            key={key}
            ref={panelRef(key)}
            aria-hidden={key !== active}
            className={`flex min-w-0 flex-col self-start [grid-area:1/1] ${key === active ? '' : 'invisible'}`}
          >
            {content}
          </div>
        ))}
      </div>
    </div>
  )
}

export function CommandsIntro() {
  const t = useTranslations(useLocale())

  return (
    <div className="flex max-w-[44em] flex-col gap-4">
      <span className="font-mono text-[11px] leading-none font-medium tracking-[.14em] text-accent-text uppercase">
        {t('commands.eyebrow')}
      </span>
      <h2 className="text-[clamp(32px,4.4vw,52px)] leading-[1.04] font-medium tracking-[-.035em]">
        {t('commands.heading')}
      </h2>
      <p className="text-muted-foreground">{t('commands.lead')}</p>
    </div>
  )
}
