import { cn, defaultSponsors, SponsorCards, ContributorCards, type Contributor } from '@explainer/ui'
import * as React from 'react'

export interface TocHeading {
  depth: number
  slug: string
  text: string
}

interface TocProps {
  headings: TocHeading[]
  title: string
  contributorsTitle: string
  sponsorsTitle: string
  contributors?: Contributor[]
}

export function TableOfContents({ headings, title, contributorsTitle, sponsorsTitle, contributors = [] }: TocProps) {
  const filtered = headings.filter((h) => h.depth >= 2 && h.depth <= 3)
  const [activeId, setActiveId] = React.useState<string>('')

  React.useEffect(() => {
    const elements = filtered.map((h) => document.getElementById(h.slug)).filter(Boolean) as HTMLElement[]
    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
            break
          }
        }
      },
      { rootMargin: '-80px 0px -75% 0px' },
    )

    for (const el of elements) {
      observer.observe(el)
    }

    const onScroll = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 50
      if (atBottom && elements.length > 0) {
        setActiveId(elements[elements.length - 1].id)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [filtered.map((h) => h.slug).join(',')])

  if (filtered.length === 0) return null

  // Number h3 headings: counter resets at each h2
  let h3Counter = 0
  const numbered = filtered.map((heading) => {
    if (heading.depth === 2) {
      h3Counter = 0
      return { ...heading, label: heading.text }
    }
    h3Counter++
    return { ...heading, label: `${h3Counter}. ${heading.text}` }
  })

  return (
    <nav className="sticky top-(--header-height,4rem) hidden h-[calc(100vh-var(--header-height,4rem))] w-52 shrink-0 overflow-y-auto border-l border-border py-8 xl:block">
      <p className="mb-3 px-4 font-mono text-[11px] tracking-[.14em] text-muted-foreground uppercase">{title}</p>
      <ul>
        {numbered.map((heading) => (
          <li key={heading.slug}>
            <a
              href={`#${heading.slug}`}
              className={cn(
                'block py-1 pr-3 text-[13px] leading-snug transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary',
                heading.depth === 3 ? 'pl-7' : 'pl-4',
                activeId === heading.slug
                  ? 'text-foreground shadow-[inset_2px_0_0_var(--color-primary)]'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {heading.label}
            </a>
          </li>
        ))}
      </ul>
      <SponsorCards sponsors={defaultSponsors} title={sponsorsTitle} className="mt-6 border-solid px-4 pt-5" />
      <ContributorCards contributors={contributors} title={contributorsTitle} className="mt-6 border-solid px-4 pt-5" />
    </nav>
  )
}
