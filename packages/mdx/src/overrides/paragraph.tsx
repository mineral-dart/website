import * as React from 'react'
import { cn } from '@explainer/ui'

export function Paragraph({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('text-base leading-[1.7] text-foreground [&:not(:first-child)]:mt-4', className)} {...props} />
}
