import type { SiteHeaderLabels, SiteHeaderLinks } from '../lib/site-header'
import { ThemeMenu } from './theme-menu'

export interface SiteHeaderProps {
  links: SiteHeaderLinks
  labels: SiteHeaderLabels
  /** Target of the solid "Get started" cell. */
  getStartedHref: string
  /** Current locale, highlighted in the EN/FR cell. */
  locale: string
  /** Called with the other locale when the EN/FR cell is clicked. */
  onLocaleToggle: (next: string) => void
}

const cell =
  'hidden items-center border-l border-border px-4 text-[13.5px] whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary md:flex'

/** The landing top bar, shared as-is by the website, the docs and the blog. */
export function SiteHeader({ links, labels, getStartedHref, locale, onLocaleToggle }: SiteHeaderProps) {
  const next = locale === 'en' ? 'fr' : 'en'

  return (
    <header className="sticky top-[env(safe-area-inset-top,0px)] z-10 border-b border-border bg-background">
      <div className="mx-auto flex h-12 max-w-[1160px] items-stretch border-x border-border">
        <a href={links.home} className="flex items-center gap-2 px-4 text-[15px] font-semibold text-foreground">
          <img src="/logo.svg" alt="" className="h-5 w-[18px]" />
          Mineral
        </a>
        <nav aria-label={labels.navigation} className="contents">
          <a href={links.docs} className={cell}>{labels.docs}</a>
          <a href={links.guide} className={cell}>{labels.guide}</a>
          <a href={links.blog} className={cell}>{labels.blog}</a>
          <a href={links.changelog} className={cell}>{labels.changelog}</a>
        </nav>
        <div className="flex-1" />
        <a href={links.github} className={cell}>{labels.github}</a>
        <button
          type="button"
          onClick={() => onLocaleToggle(next)}
          aria-label={`${labels.language}: ${next.toUpperCase()}`}
          className="flex h-full items-center border-l border-border px-4 font-mono text-[13px] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
        >
          <span className={locale === 'en' ? 'font-semibold text-foreground' : ''}>EN</span>
          <span className="px-1 text-border">/</span>
          <span className={locale === 'fr' ? 'font-semibold text-foreground' : ''}>FR</span>
        </button>
        <ThemeMenu labels={labels.theme} />
        <a
          href={getStartedHref}
          className="flex items-center bg-primary px-5 text-[13px] font-semibold whitespace-nowrap text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground"
        >
          {labels.getStarted}
        </a>
      </div>
    </header>
  )
}
