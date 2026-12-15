import { cn } from '@explainer/ui'
import * as React from 'react'

function getAnchor(text: React.ReactNode): string {
  if (typeof text === 'string') {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
  }
  return ''
}

function createHeading(level: 1 | 2 | 3 | 4 | 5 | 6) {
  const Tag = `h${level}` as const
  const styles: Record<number, string> = {
    1: 'mb-6 text-[clamp(32px,4vw,44px)] font-medium leading-[1.05] tracking-[-.035em]',
    2: 'mt-14 mb-4 text-2xl font-medium tracking-[-.02em]',
    3: 'mt-9 mb-3 text-lg font-semibold tracking-[-.01em]',
    4: 'mt-7 mb-2 text-base font-semibold',
    5: 'mt-6 mb-2 text-[15px] font-semibold',
    6: 'mt-6 mb-2 text-sm font-semibold',
  }

  const Heading = ({ className, children, id, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => {
    const anchor = id ?? getAnchor(children)
    return (
      <Tag id={anchor} className={cn(styles[level], 'group scroll-mt-28 text-foreground', className)} {...props}>
        {children}
        {anchor && (
          <a
            href={`#${anchor}`}
            className="ml-2 font-mono text-[.7em] text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100"
            aria-label={`Link to ${typeof children === 'string' ? children : 'section'}`}
          >
            #
          </a>
        )}
      </Tag>
    )
  }
  Heading.displayName = `Heading${level}`
  return Heading
}

export const H1 = createHeading(1)
export const H2 = createHeading(2)
export const H3 = createHeading(3)
export const H4 = createHeading(4)
export const H5 = createHeading(5)
export const H6 = createHeading(6)
