import { useEffect, useState } from 'react'
import { Icon } from '@iconify/react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  applyTheme,
  getCookie,
  setCookie,
  watchSystemTheme,
  type Theme,
} from '@explainer/ui'
import { useLocale } from '../../lib/landing/use-locale'
import { useTranslations } from '../../i18n/utils'

const THEMES: Theme[] = ['light', 'dark', 'system']

const ICONS: Record<Theme, string> = {
  light: 'lucide:sun',
  dark: 'lucide:moon',
  system: 'lucide:monitor',
}

function readTheme(): Theme {
  const stored = getCookie('theme')
  return THEMES.includes(stored as Theme) ? (stored as Theme) : 'system'
}

export function ThemeMenu() {
  const t = useTranslations(useLocale())
  const [theme, setTheme] = useState<Theme>('system')

  useEffect(() => {
    const initial = readTheme()
    setTheme(initial)
    applyTheme(initial)
    return watchSystemTheme(() => {
      if (readTheme() === 'system') applyTheme('system')
    })
  }, [])

  const select = (value: string) => {
    const next = value as Theme
    setTheme(next)
    setCookie('theme', next)
    applyTheme(next)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label={t('theme.label')}
          className="grid h-full place-items-center border-l border-border px-3.5 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
        >
          <Icon icon={ICONS[theme]} className="size-4" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={6}
        className="min-w-[150px] rounded-[5px] border-border bg-card p-1 shadow-lg"
      >
        <DropdownMenuRadioGroup value={theme} onValueChange={select}>
          {THEMES.map((value) => (
            <DropdownMenuRadioItem
              key={value}
              value={value}
              className="gap-2.5 rounded-[5px] px-2.5 py-2 text-[13.5px] font-medium focus:bg-soft focus:text-foreground data-[state=checked]:bg-soft data-[state=checked]:text-accent-text"
            >
              <Icon icon={ICONS[value]} className="size-4" />
              {t(`theme.${value}`)}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
