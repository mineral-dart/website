import { useLocale } from '../../lib/landing/use-locale'
import { useTranslations } from '../../i18n/utils'

const PILLARS = ['events', 'commands', 'components', 'cache'] as const

export function PillarsList() {
  const t = useTranslations(useLocale())

  return (
    <div className="grid grid-cols-4 border-y border-border max-[900px]:grid-cols-2 max-[480px]:grid-cols-1">
      {PILLARS.map((pillar, index) => (
        <div
          key={pillar}
          className="flex min-w-0 flex-col gap-1.5 border-r border-border px-6 py-[22px] last:border-r-0 max-[900px]:nth-2:border-r-0 max-[900px]:nth-[-n+2]:border-b max-[480px]:border-r-0 max-[480px]:border-b max-[480px]:last:border-b-0"
        >
          <span className="font-mono text-[11px] tracking-[.14em] text-accent-text uppercase">
            {String(index + 1).padStart(2, '0')}
          </span>
          <h3 className="text-[22px] font-medium tracking-[-.02em]">{t(`pillars.${pillar}.title`)}</h3>
          <span className="font-mono text-xs leading-[1.4] text-muted-foreground">{t(`pillars.${pillar}.sub`)}</span>
        </div>
      ))}
    </div>
  )
}
