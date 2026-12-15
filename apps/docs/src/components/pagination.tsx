import { cn } from '@explainer/ui'

interface PaginationLink {
  title: string
  href: string
}

interface PaginationProps {
  prev: PaginationLink | null
  next: PaginationLink | null
  labels: { previous: string; next: string }
}

const cell =
  'group flex min-w-0 flex-col gap-1.5 px-5 py-4 transition-colors hover:bg-soft focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary'
const label = 'font-mono text-[11px] tracking-[.14em] text-muted-foreground uppercase'

export function Pagination({ prev, next, labels }: PaginationProps) {
  if (!prev && !next) return null

  return (
    <nav className="mt-16 grid grid-cols-1 overflow-hidden rounded-[5px] border border-border sm:grid-cols-2">
      {prev ? (
        <a href={prev.href} className={cell}>
          <span className={label}>← {labels.previous}</span>
          <span className="text-[15px] font-medium text-foreground">{prev.title}</span>
        </a>
      ) : (
        <div className="hidden sm:block" />
      )}
      {next ? (
        <a
          href={next.href}
          className={cn(cell, 'border-t border-border text-right sm:items-end sm:border-t-0 sm:border-l', !prev && 'border-t-0')}
        >
          <span className={label}>{labels.next} →</span>
          <span className="text-[15px] font-medium text-foreground">{next.title}</span>
        </a>
      ) : (
        <div className="hidden border-l border-border sm:block" />
      )}
    </nav>
  )
}
