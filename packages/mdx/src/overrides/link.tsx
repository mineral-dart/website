import * as React from 'react'
import { cn, withTrailingSlash } from '@explainer/ui'

export function Link({
  className,
  href,
  children,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const isExternal = href?.startsWith('http')
  return (
    <a
      href={href ? withTrailingSlash(href) : href}
      className={cn(
        'text-accent-text underline-offset-4 hover:underline',
        className,
      )}
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...props}
    >
      {children}
    </a>
  )
}
