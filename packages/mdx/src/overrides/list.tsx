import * as React from 'react'
import { cn } from '@explainer/ui'

export function UnorderedList({ className, ...props }: React.HTMLAttributes<HTMLUListElement>) {
  return <ul className={cn('my-4 ml-6 list-disc text-base leading-[1.7] marker:text-muted-foreground [&>li]:mt-1.5', className)} {...props} />
}

export function OrderedList({ className, ...props }: React.HTMLAttributes<HTMLOListElement>) {
  return <ol className={cn('my-4 ml-6 list-decimal text-base leading-[1.7] marker:font-mono marker:text-[13px] marker:text-muted-foreground [&>li]:mt-1.5', className)} {...props} />
}
