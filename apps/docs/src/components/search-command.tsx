import { Icon } from '@iconify/react'
import * as React from 'react'
import { SearchDialog } from './search-dialog'

interface SearchCommandProps {
  label: string
  /** Bind ⌘K / Ctrl+K; only one trigger on the page should. */
  shortcut?: boolean
}

export function SearchCommand({ label, shortcut = true }: SearchCommandProps) {
  const [open, setOpen] = React.useState(false)
  const [shortcutLabel, setShortcutLabel] = React.useState('⌘K')

  React.useEffect(() => {
    if (!/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)) setShortcutLabel('Ctrl K')
  }, [])

  React.useEffect(() => {
    if (!shortcut) return
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setOpen((prev) => !prev)
      }
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [shortcut])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex w-full items-center gap-2.5 rounded-[5px] border border-border bg-soft px-3 py-2 text-[13.5px] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
      >
        <Icon icon="lucide:search" className="size-4 shrink-0" />
        <span className="flex-1 text-left">{label}</span>
        {shortcut && (
          <kbd className="rounded-[3px] border border-border bg-background px-1.5 py-px font-mono text-[11px]">{shortcutLabel}</kbd>
        )}
      </button>
      <SearchDialog open={open} onClose={() => setOpen(false)} />
    </>
  )
}
