import { cn } from '@explainer/ui'

export interface AuthorCardProps {
  author: {
    name: string
    title: string
    avatar: string
    href?: string
  }
  label?: string
  className?: string
}

export function AuthorCard({ author, label = 'Written by', className }: AuthorCardProps) {
  const content = (
    <div className="flex items-center gap-3">
      <img
        src={author.avatar}
        alt={author.name}
        className="size-9 shrink-0 rounded-full border border-border"
        loading="lazy"
      />
      <div className="min-w-0">
        <p className="truncate text-sm font-medium">{author.name}</p>
        <p className="truncate font-mono text-[11px] text-muted-foreground">{author.title}</p>
      </div>
    </div>
  )

  return (
    <div className={className}>
      <p className="mb-3 font-mono text-[11px] tracking-[.14em] text-muted-foreground uppercase">{label}</p>
      {author.href ? (
        <a
          href={author.href}
          target="_blank"
          rel="noopener noreferrer"
          className="-mx-2 block p-2 transition-colors hover:bg-soft focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
        >
          {content}
        </a>
      ) : (
        <div className="p-2 -mx-2">{content}</div>
      )}
    </div>
  )
}
