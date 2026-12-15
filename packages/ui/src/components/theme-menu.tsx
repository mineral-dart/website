import { useEffect, useState } from 'react'
import { getCookie, setCookie } from '../lib/cookies'
import { applyTheme, watchSystemTheme, type Theme } from '../lib/theme'
import { DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from './dropdown'

const THEMES: Theme[] = ['light', 'dark', 'system']

/** The inline head script sets <html data-theme>, so the right icon shows before hydration. */
const TRIGGER_ICON: Record<Theme, string> = {
  light: 'hidden size-4 in-data-[theme=light]:block',
  dark: 'hidden size-4 in-data-[theme=dark]:block',
  system: 'hidden size-4 in-data-[theme=system]:block',
}

/** Lucide sun / moon / monitor, inlined so the icon is server-rendered (no empty cell before hydration). */
function ThemeIcon({ theme, className = 'size-4' }: { theme: Theme; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {theme === 'light' && (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2m-7.07-17.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </>
      )}
      {theme === 'dark' && <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />}
      {theme === 'system' && (
        <>
          <rect width="20" height="14" x="2" y="3" rx="2" />
          <path d="M8 21h8M12 17v4" />
        </>
      )}
    </svg>
  )
}

export interface ThemeMenuLabels {
  label: string
  light: string
  dark: string
  system: string
}

function readTheme(): Theme {
  const stored = getCookie('theme')
  return THEMES.includes(stored as Theme) ? (stored as Theme) : 'system'
}

/** Light / Dark / System menu shown as a bordered header cell. */
export function ThemeMenu({ labels }: { labels: ThemeMenuLabels }) {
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
          aria-label={labels.label}
          className="grid h-full place-items-center border-l border-border px-3.5 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
        >
          {THEMES.map((value) => (
            <ThemeIcon key={value} theme={value} className={TRIGGER_ICON[value]} />
          ))}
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
              <ThemeIcon theme={value} />
              {labels[value]}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
