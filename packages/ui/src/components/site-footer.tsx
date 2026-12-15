import { cn } from '../lib/utils'
import { PixelGem } from './pixel-gem'

export interface SiteFooterLink {
  label: string
  href: string
}

export interface SiteFooterProps {
  copyright: string
  tagline: string
  links?: SiteFooterLink[]
  className?: string
}

export function SiteFooter({ copyright, tagline, links = [], className }: SiteFooterProps) {
  return (
    <footer
      className={cn(
        'mx-auto flex w-full max-w-[1160px] flex-wrap border-x border-border justify-between gap-4 px-6 pt-6 pb-10 font-mono text-xs leading-normal text-muted-foreground',
        className,
      )}
    >
      <span>{copyright}</span>
      {links.length > 0 && (
        <nav className="flex flex-wrap gap-x-5 gap-y-2">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-foreground">
              {link.label}
            </a>
          ))}
        </nav>
      )}
      <span className="flex items-center gap-2">
        <PixelGem className="h-[13px] w-[9px]" />
        {tagline}
      </span>
    </footer>
  )
}
