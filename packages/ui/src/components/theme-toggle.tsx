'use client'

import * as React from 'react'
import { Icon } from '@iconify/react'
import { cn } from '../lib/utils'
import { setCookie, getCookie } from '../lib/cookies'
import { applyTheme, watchSystemTheme, type Theme } from '../lib/theme'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './dropdown'

const icons: Record<Theme, string> = {
  light: 'lucide:sun',
  dark: 'lucide:moon',
  system: 'lucide:monitor',
}

const labels: Record<Theme, string> = {
  light: 'Light',
  dark: 'Dark',
  system: 'System',
}

export function ThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = React.useState<Theme>('light')

  React.useEffect(() => {
    const stored = getCookie('theme') as Theme | null
    const initial: Theme = stored ?? 'system'
    setTheme(initial)
    applyTheme(initial)

    return watchSystemTheme(() => {
      if ((getCookie('theme') ?? 'system') === 'system') {
        applyTheme('system')
      }
    })
  }, [])

  const select = (next: Theme) => {
    setTheme(next)
    setCookie('theme', next)
    applyTheme(next)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className={cn(
            'inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors',
            className,
          )}
          aria-label="Toggle theme"
        >
          <Icon
            icon={theme === 'system' ? 'lucide:monitor' : theme === 'dark' ? 'lucide:moon' : 'lucide:sun'}
            className="size-5"
          />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {(['light', 'dark', 'system'] as const).map((t) => (
          <DropdownMenuItem key={t} onClick={() => select(t)}>
            <Icon icon={icons[t]} className="size-4" />
            {labels[t]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
